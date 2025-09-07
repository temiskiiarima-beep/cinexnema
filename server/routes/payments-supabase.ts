import express, { Request, Response } from "express";
import { authenticateTokenSupabase } from "../middleware/auth-supabase";
import { getSupabaseAdmin } from "../utils/supabaseClient";

const router = express.Router();

// Helper: add months safely
function addMonths(date: Date, months: number) {
  const d = new Date(date);
  d.setMonth(d.getMonth() + months);
  return d;
}

// Registrar pagamento de assinante
router.post(
  "/subscriber",
  authenticateTokenSupabase,
  async (req: Request & { user?: any }, res: Response) => {
    try {
      const sb = getSupabaseAdmin();
      const user = req.user;
      if (!user || !user.id) {
        return res.status(401).json({ error: "Token inválido" });
      }

      const { amount, currency, plan, payment_method, transaction_id } =
        req.body || {};
      if (!amount || !currency || !plan || !payment_method || !transaction_id) {
        return res
          .status(400)
          .json({ error: "Parâmetros obrigatórios ausentes" });
      }

      const now = new Date();
      const endsAt = addMonths(now, 1);
      const nowIso = now.toISOString();

      // Inserir pagamento
      const { data: paymentData, error: paymentError } = await sb
        .from("payments")
        .insert([
          {
            user_id: user.id,
            amount,
            currency,
            plan,
            status: "completed",
            payment_method,
            transaction_id,
            created_at: nowIso,
            updated_at: nowIso,
          },
        ])
        .select()
        .limit(1);

      if (paymentError)
        return res
          .status(400)
          .json({ error: paymentError.message || paymentError });

      // Upsert assinatura ativa
      await sb.from("subscriptions").upsert(
        {
          user_id: user.id,
          status: "active",
          plan,
          started_at: nowIso,
          ends_at: endsAt.toISOString(),
          updated_at: nowIso,
        },
        { onConflict: "user_id" },
      );

      // Upsert dados_assinantes
      try {
        await sb.from("dados_assinantes").upsert(
          {
            user_id: user.id,
            email: user.email,
            status: "ativa",
            plano: plan,
            inicio: nowIso,
            termino: endsAt.toISOString(),
            atualizado_em: nowIso,
          } as any,
          { onConflict: "user_id" },
        );
      } catch {}

      // Atualizar flags no users
      try {
        await sb
          .from("users")
          .update({
            is_premium: true,
            subscription_status: "active",
            subscription_plan: plan,
            subscription_start: nowIso,
            subscription_end: endsAt.toISOString(),
            updated_at: nowIso,
          })
          .eq("id", user.id);
      } catch {}

      return res.json({
        payment: paymentData?.[0] || null,
        subscription_status: "active",
      });
    } catch (err: any) {
      return res.status(500).json({ error: err.message || String(err) });
    }
  },
);

// Registrar pagamento do criador (considera carência de 3 meses e comissão de 30% após)
router.post(
  "/creator",
  authenticateTokenSupabase,
  async (req: Request & { user?: any }, res: Response) => {
    try {
      const sb = getSupabaseAdmin();
      const user = req.user;
      if (!user || !user.id) {
        return res.status(401).json({ error: "Token inválido" });
      }

      const { amount, currency, payment_method, transaction_id } =
        req.body || {};
      if (!amount || !currency || !payment_method || !transaction_id) {
        return res
          .status(400)
          .json({ error: "Parâmetros obrigatórios ausentes" });
      }

      // Buscar criador
      const { data: creator, error: creatorError } = await sb
        .from("creators")
        .select("*")
        .eq("id", user.id)
        .maybeSingle();
      if (creatorError)
        return res
          .status(400)
          .json({ error: creatorError.message || creatorError });
      if (!creator)
        return res.status(404).json({ error: "Criador não encontrado" });

      const createdAt = new Date(creator.created_at || new Date());
      const graceEnd = addMonths(createdAt, 3);
      const now = new Date();
      const nowIso = now.toISOString();

      let statusPagamento = "completed";
      let comissaoPercentual = 0;

      if (now < graceEnd) {
        statusPagamento = "carencia"; // marcação informativa
      } else {
        comissaoPercentual = 30;
      }

      const { data: paymentData, error: paymentError } = await sb
        .from("payments")
        .insert([
          {
            user_id: user.id,
            amount,
            currency,
            plan: "creator",
            status: statusPagamento,
            payment_method,
            transaction_id,
            created_at: nowIso,
            updated_at: nowIso,
          },
        ])
        .select()
        .limit(1);

      if (paymentError)
        return res
          .status(400)
          .json({ error: paymentError.message || paymentError });

      // Atualizar status do criador (apenas rótulo informativo)
      try {
        await sb
          .from("creators")
          .update({ status: statusPagamento })
          .eq("id", user.id);
      } catch {}

      return res.json({
        payment: paymentData?.[0] || null,
        comissaoPercentual,
      });
    } catch (err: any) {
      return res.status(500).json({ error: err.message || String(err) });
    }
  },
);

// Listar pagamentos do usuário autenticado
router.get(
  "/me",
  authenticateTokenSupabase,
  async (req: Request & { user?: any }, res: Response) => {
    try {
      const sb = getSupabaseAdmin();
      const user = req.user;
      if (!user || !user.id)
        return res.status(401).json({ error: "Token inválido" });

      const { data, error } = await sb
        .from("payments")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });
      if (error) return res.status(400).json({ error: error.message || error });
      return res.json({
        tipo: user.role || "subscriber",
        payments: data || [],
      });
    } catch (err: any) {
      return res.status(500).json({ error: err.message || String(err) });
    }
  },
);

export default router;
