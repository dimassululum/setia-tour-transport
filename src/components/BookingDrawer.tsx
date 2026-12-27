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
  defaultService = "wisata",
  defaultPackage,
  defaultUnit,
  lockService = true,
  title,
  subtitle,
  triggerLabel = "Konsultasi via WhatsApp",
  triggerVariant = "hero",
  triggerSize = "xl",
  triggerClassName,
}: {
  defaultService?: ServiceType;
  defaultPackage?: string;
  defaultUnit?: string;
  lockService?: boolean;
  title: string;
  subtitle?: string;
  triggerLabel?: string;
  triggerVariant?: ButtonProps["variant"];
  triggerSize?: ButtonProps["size"];
  triggerClassName?: string;
}) {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant={triggerVariant} size={triggerSize} className={triggerClassName ?? "w-full"}>
          <MessageCircle /> {triggerLabel}
        </Button>
      </DrawerTrigger>
      <DrawerContent data-site-theme="setia" className="max-h-[92vh] overflow-y-auto">
        <DrawerTitle className="sr-only">{title}</DrawerTitle>
        {subtitle && <DrawerDescription className="sr-only">{subtitle}</DrawerDescription>}
        <div className="px-4 pb-6">
          <BookingForm
            defaultService={defaultService}
            defaultPackage={defaultPackage}
            defaultUnit={defaultUnit}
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
