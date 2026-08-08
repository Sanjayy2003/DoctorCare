# Medicine API

All write operations require the existing admin `atoken` request header.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/medicine/list` | List medicines. Supports `search`, `category`, `available`, `requiresPrescription`, `page`, `limit`, and `sort`. |
| GET | `/api/medicine/:medicineId` | Fetch one medicine. |
| POST | `/api/medicine/add` | Create a medicine. |
| PATCH / PUT | `/api/medicine/:medicineId` | Update one or more medicine fields. |
| DELETE | `/api/medicine/:medicineId` | Delete a medicine. |

Required create fields: `name`, `category`, `price`, `description`, `dosage`, and `manufacturer`.

`customData` accepts an object (or JSON string in form submissions) for medicine-specific attributes. For example:

```json
{
  "name": "Paracetamol 650",
  "category": "Pain Relief",
  "price": 45,
  "description": "Pain and fever relief tablets.",
  "dosage": "Take as directed by a doctor.",
  "manufacturer": "Example Pharma",
  "stock": 120,
  "customData": {
    "strength": "650 mg",
    "packSize": "15 tablets",
    "expiryDate": "2027-06"
  }
}
```

Valid `sort` values are `newest`, `oldest`, `priceAsc`, `priceDesc`, `rating`, and `name`.

## Initial catalogue migration

To add the original frontend catalogue to MongoDB once, run `npm run seed:medicines` from `backend`. The command is idempotent: it only inserts a medicine when the same name and manufacturer do not already exist.
