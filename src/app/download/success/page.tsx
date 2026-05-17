import { DownloadSuccess } from "@/components/shop/download-success";
import { Suspense } from "react";

export default function DownloadSuccessPage() {
  return (
    <Suspense fallback={null}>
      <DownloadSuccess />
    </Suspense>
  );
}
