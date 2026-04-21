import { createDotCMSClient } from "@dotcms/client";

// Create a client instance
export const dotcmsClient = createDotCMSClient({
  dotcmsUrl: process.env.NEXT_PUBLIC_DOTCMS_HOST ?? "",
  authToken: process.env.NEXT_PUBLIC_DOTCMS_AUTH_TOKEN ?? "",
  siteId: process.env.NEXT_PUBLIC_DOTCMS_SITE_ID ?? "",
});

//
// // Start using the client!
// const response = await dotcmsClient.page.get("/home");
// console.log(response);
