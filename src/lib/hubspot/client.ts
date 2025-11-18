import { Client } from "@hubspot/api-client";

export function getHubSpotClient(): Client {
  const token = process.env.HUBSPOT_PRIVATE_APP_TOKEN;

  if (!token) {
    throw new Error("HUBSPOT_PRIVATE_APP_TOKEN is not configured");
  }

  return new Client({ accessToken: token });
}
