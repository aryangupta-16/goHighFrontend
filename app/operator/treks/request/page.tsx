"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CloudUploadRounded } from "@mui/icons-material";
import { Button } from "@/app/components/ui/Button";
import { Input } from "@/app/components/ui/Input";
import { Textarea } from "@/app/components/ui/Textarea";
import { Select } from "@/app/components/ui/Select";
import { Toast } from "@/app/components/ui/Toast";
import { useRequestTrek } from "@/app/lib/hooks/treks/useTreks";
import type { RequestTrekDto } from "@/app/lib/api/types";

const DIFFICULTY_OPTIONS = [
  { value: "easy", label: "Easy" },
  { value: "moderate", label: "Moderate" },
  { value: "hard", label: "Hard" },
  { value: "expert", label: "Expert" },
];
import { TrekRequestForm } from "@/app/components/treks/TrekRequestForm";

export default function OperatorTrekRequestPage() {
  return <TrekRequestForm />;
}
