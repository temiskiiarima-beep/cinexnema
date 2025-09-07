import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContextReal";

interface ContentAccessInfo {
  hasAccess: boolean;
  isSubscriber: boolean;
  subscriptionStatus: string | null;
  isLoading: boolean;
  paymentConfirmed: boolean;
  subscriptionDetails: any;
}

export const useContentAccess = (): ContentAccessInfo => {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);
  const [subscriptionStatus, setSubscriptionStatus] = useState<string | null>(
    null,
  );
  const [creatorGraceMonthsLeft, setCreatorGraceMonthsLeft] =
    useState<number>(0);
  const [subscriptionDetails, setSubscriptionDetails] = useState<any>(null);

  useEffect(() => {
    checkAccess();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id, user?.role, user?.subscriptionStatus, user?.isPremium]);

  const checkAccess = async () => {
    if (!user) {
      setIsLoading(false);
      return;
    }

    if (user.role === "admin") {
      setPaymentConfirmed(true);
      setSubscriptionStatus("active");
      setIsLoading(false);
      return;
    }

    try {
      const token = localStorage.getItem("xnema_token");

      // 1) Refresh user from backend (authoritative)
      try {
        const resp = await fetch("/api/auth/me", {
          headers: { Authorization: `Bearer ${token || ""}` },
        });
        if (resp.ok) {
          const data = await resp.json();
          const u = data?.user || {};
          const isActive =
            Boolean(u?.isPremium) ||
            String(u?.subscriptionStatus || "").toLowerCase() === "active";
          setPaymentConfirmed(isActive);
          setSubscriptionStatus(String(u?.subscriptionStatus || null));
        }
      } catch {}

      // 2) If creator, get grace status
      if (String(user.role).includes("creator")) {
        try {
          const resp = await fetch("/api/creators/analytics", {
            headers: { Authorization: `Bearer ${token || ""}` },
          });
          if (resp.ok) {
            const data = await resp.json();
            const months = Number(data?.data?.overview?.graceMonthsLeft || 0);
            setCreatorGraceMonthsLeft(isFinite(months) ? months : 0);
          }
        } catch {}
      } else {
        setCreatorGraceMonthsLeft(0);
      }

      // Optional: fetch subscription details if needed in UI
      try {
        const resp = await fetch("/api/subscription/status", {
          headers: { Authorization: `Bearer ${token || ""}` },
        });
        if (resp.ok) {
          const data = await resp.json();
          setSubscriptionDetails(data?.subscription || null);
        }
      } catch {}
    } finally {
      setIsLoading(false);
    }
  };

  const isSubscriber = String(user?.role || "").toLowerCase() === "subscriber";
  const isCreator = String(user?.role || "").includes("creator");

  const creatorGraceOver =
    isCreator &&
    creatorGraceMonthsLeft === 0 &&
    creatorGraceMonthsLeft !== null;

  const hasAccess =
    user?.role === "admin" ||
    (isSubscriber && paymentConfirmed) ||
    (isCreator && (paymentConfirmed || creatorGraceOver));

  return {
    hasAccess,
    isSubscriber,
    subscriptionStatus,
    isLoading,
    paymentConfirmed,
    subscriptionDetails,
  };
};
