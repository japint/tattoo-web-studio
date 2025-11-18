import { getHubSpotClient } from "./client";
import { HubSpotContact, CreateContactResponse } from "./types";

export async function createOrUpdateContact(
  data: HubSpotContact
): Promise<CreateContactResponse> {
  const hubspotClient = getHubSpotClient();

  try {
    // Clean properties - remove undefined and null values
    const properties: Record<string, string> = {};

    for (const [key, value] of Object.entries(data)) {
      if (value !== undefined && value !== null && value !== "") {
        properties[key] = String(value);
      }
    }

    // Create new contact (HubSpot will handle duplicates automatically)
    const newContact = await hubspotClient.crm.contacts.basicApi.create({
      properties,
    });

    return {
      success: true,
      action: "created",
      contactId: newContact.id,
      message: "Contact created successfully",
    };
  } catch (error) {
    console.error("HubSpot Contact Error:", error);

    // Type-safe error handling
    const errorMessage =
      error instanceof Error
        ? error.message
        : "Failed to create/update contact";

    throw new Error(errorMessage);
  }
}
