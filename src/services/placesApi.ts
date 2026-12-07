// Google Places API (New) - Text Search.
// Docs: https://developers.google.com/maps/documentation/places/web-service/text-search
//
// The API key is read from the .env file (EXPO_PUBLIC_GOOGLE_PLACES_API_KEY),
// so it is never written in the code or uploaded to GitHub.

const SEARCH_URL = 'https://places.googleapis.com/v1/places:searchText';

// Only basic fields are requested, so every search stays in the cheaper
// "Pro" price group (rating and phone number would cost more).
const FIELD_MASK =
  'places.id,places.displayName,places.formattedAddress,places.googleMapsUri';

// The shape of one place in Google's answer (only the fields we ask for).
export type PlaceResult = {
  id: string;
  displayName?: { text: string };
  formattedAddress?: string;
  googleMapsUri?: string;
};

type SearchResponse = {
  places?: PlaceResult[];
};

export async function searchPlaces(query: string): Promise<PlaceResult[]> {
  const apiKey = process.env.EXPO_PUBLIC_GOOGLE_PLACES_API_KEY;

  if (!apiKey) {
    throw new Error('The Google Places API key is missing. Add it to the .env file.');
  }

  const response = await fetch(SEARCH_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': apiKey,
      'X-Goog-FieldMask': FIELD_MASK,
    },
    body: JSON.stringify({
      textQuery: query,
      pageSize: 10,
      languageCode: 'en',
      regionCode: 'EG',
    }),
  });

  if (!response.ok) {
    throw new Error(`Google Places returned an error (${response.status}).`);
  }

  const data = (await response.json()) as SearchResponse;
  return data.places ?? []; // no "places" means nothing was found
}
