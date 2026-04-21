"use client";

import { dotcmsClient } from "@/utils/dotCMSClient";
import { useEffect } from "react";

export default function Home() {
  // Start using the client!
  useEffect(() => {
    getDotcmsPage();
  }, []);

  const getDotcmsPage = async () => {
    const response = await dotcmsClient.page.get("/home");
    console.log(response);
  };

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black"></div>
  );
}
