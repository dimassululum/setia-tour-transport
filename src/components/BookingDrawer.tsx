import { MessageCircle } from "lucide-react";

import { BookingForm, type ServiceType } from "@/components/BookingForm";
import { Button, type ButtonProps } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

export function BookingDrawer({
  defaultService,
  lockService = true,
  title,
  subtitle,
  triggerLabel = "Tanya / Pesan Sekarang",
  triggerVariant = "whatsapp",
  triggerClassName,
}: {
  defaultService: ServiceType;
  lockService?: boolean;
  title: string;
  subtitle?: string;
  triggerLabel?: string;
  triggerVariant?: ButtonProps["variant"];
  triggerClassName?: string;
}) {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant={triggerVariant} size="xl" className={triggerClassName ?? "w-full"}>
          <MessageCircle /> {triggerLabel}
        </Button>
      </DrawerTrigger>
      <DrawerContent className="max-h-[92vh] overflow-y-auto">
        <DrawerTitle className="sr-only">{title}</DrawerTitle>
        {subtitle && <DrawerDescription className="sr-only">{subtitle}</DrawerDescription>}
        <div className="px-4 pb-6">
          <BookingForm
            defaultService={defaultService}
            lockService={lockService}
            title={title}
            subtitle={subtitle}
            className="rounded-2xl shadow-none"
          />
        </div>
      </DrawerContent>
    </Drawer>
  );
}
