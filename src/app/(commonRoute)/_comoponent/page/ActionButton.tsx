"use clint";
import { Button } from "@/components/ui/button";
import React from "react";
import { useFormStatus } from "react-dom";

export default function ActionButton({ children }) {
  const { pending } = useFormStatus();

  return <Button type="submit">{pending ? "loading" : children}</Button>;
}
