# Chapter No 1

- Spin up dotcms instance from dotCMS releases (clean instance)
- create an nextjs project
- install dotCMS client and types (!imp version 1.4.0 please since the latest version 1.5.0 not compatible till next release)
- get site id and token from the instance
- configure the env variable and setup the dotCMS client
- call the api with the following

```ts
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

```
