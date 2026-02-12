"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cancelSubscription } from "@/api/payment";
import { toast } from "sonner";

export default function CancelSubscription() {
  const [open, setOpen] = useState(false);

  const handleConfirmCancel = async () => {
    await cancelSubscription()
      .then((res) => {
        if (res.success) {
          toast.success("Subscription cancelled successfully");
          window.location.reload();
        } else {
          toast.error("Failed to cancel subscription");
        }
      })
      .catch((err) => {
        toast.error(
          err.response?.data?.message || "Failed to cancel subscription"
        );
      })
      .finally(() => {
        setOpen(false);
      });
  };

  return (
    <>
      <Button variant="destructive" onClick={() => setOpen(true)}>
        Cancel Subscription
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent showCloseButton={true}>
          <DialogHeader>
            <DialogTitle>Cancel subscription?</DialogTitle>
            <DialogDescription>
              Your subscription will remain active until the end of the current
              billing period. You will not be charged again. Are you sure you
              want to cancel?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-4">
            <Button variant="destructive" onClick={handleConfirmCancel}>
              Proceed
            </Button>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
