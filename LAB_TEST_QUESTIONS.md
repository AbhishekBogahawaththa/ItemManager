# IT3040 — MERN Stack Lab Test
## Item Manager Project — 2 Hours

**Name:** ___________________________  
**Index No:** ___________________________  
**Date:** ___________________________  
**Lab Group:** ___________________________

---

> **Instructions:**
> - Total time: **2 hours**. No extensions will be given.
> - You are provided with the **MERN Item Manager starter project** (separate frontend and backend).
> - Complete ALL tasks in order. Each task builds on the previous.
> - Submit your **GitHub repository URL** and **live deployment URLs** on the submission sheet.
> - Do not share your work with other students.

---

## Task 1 — Local Setup (15 marks)

Set up the provided MERN starter project on your local machine using your own MongoDB Atlas database.

**1.1** Copy the `.env.example` file to `.env` in the backend folder. Replace the placeholder with your own MongoDB Atlas connection string.

**1.2** Install all dependencies for both backend and frontend using `npm install`.

**1.3** Start the backend server and confirm it is running on port 5000 (or your chosen port) with no errors.

**1.4** Start the frontend React app and confirm it loads in the browser and displays the Item Manager UI.

**1.5** Using the running app, add **two sample items** with different names and prices to verify the database connection is working.

> **Deliverable:** Both servers running locally. Screenshot or live demo to lab instructor if requested.

---

## Task 2 — Extend the Data Model (25 marks)

You must add **at least one new meaningful field** to the Item model. Choose from one of the following options, or propose your own (get approval from instructor if choosing custom):

| Option | Field Name | Type | Notes |
|--------|-----------|------|-------|
| A | `category` | String | e.g., Electronics, Clothing, Food |
| B | `quantity` | Number | Must be ≥ 0 |
| C | `priority` | String | Values: Low, Medium, High |
| D | `supplier` | String | Supplier/vendor name |

**2.1** Add the new field to the Mongoose schema in `backend/models/Item.js` with an appropriate type and default value.

**2.2** Update the **POST** route in `backend/routes/itemRoutes.js` so that the new field is read from `req.body` and saved to MongoDB.

**2.3** Confirm the **PUT** route also handles the new field when updating an item.

**2.4** Test your backend using the browser or Postman — create an item with the new field and verify it appears correctly in MongoDB Atlas.

> **Deliverable:** Backend correctly stores and returns the new field.

---

## Task 3 — Update the Frontend (25 marks)

Extend the React frontend to support the new field you added in Task 2.

**3.1** Add an input element (text input, number input, or select dropdown as appropriate) for the new field inside the **Add Item form** in `ItemForm.js`.

**3.2** Ensure the new field's value is included in the data sent to the backend when submitting the form.

**3.3** Update the **Edit Item form** so the new field is pre-filled with the existing value when editing an item.

**3.4** Display the new field's value in the **ItemCard** component so it is visible in the item list.

**3.5** Test the full local flow: add a new item with the new field → verify it shows on the card → edit it → verify the update is reflected.

> **Deliverable:** Full local CRUD including the new field, working end-to-end.

---

## Task 4 — Publish to GitHub (10 marks)

**4.1** Create a **new public repository** on GitHub (SLIIT or personal account).

**4.2** Ensure your project has a `.gitignore` that excludes `node_modules/` and `.env`.

**4.3** Push your complete project (both `frontend/` and `backend/` folders) to the repository.

**4.4** Confirm the repository is publicly accessible by opening it in an incognito browser window.

> **Deliverable:** Public GitHub repository URL containing both frontend and backend code.

---

## Task 5 — Deploy the Backend (15 marks)

Deploy your backend to **Render** or **Railway** (free tier).

**5.1** Create/log in to your Render or Railway account and connect your GitHub repository.

**5.2** Configure the deployment:
- Root directory: `backend`
- Build command: `npm install`
- Start command: `node server.js`

**5.3** Add the required **environment variables** in the hosting platform's dashboard:
- `MONGO_URI` — your MongoDB Atlas connection string
- `PORT` — if required by the platform

**5.4** Ensure your **MongoDB Atlas IP whitelist** includes `0.0.0.0/0` so the hosting platform can connect.

**5.5** Confirm the deployment is successful and obtain your live backend URL (e.g., `https://your-app.onrender.com`). Test it by visiting `your-url/api/items` in the browser — it should return a JSON response.

> **Deliverable:** Live backend URL that returns valid JSON from the `/api/items` endpoint.

---

## Task 6 — Deploy the Frontend & Connect (10 marks)

Deploy your React frontend to **Netlify** or **Vercel** (free tier) and connect it to your live backend.

**6.1** Before deploying, update the API base URL in your frontend code to point to your live backend URL (either via an environment variable `REACT_APP_API_URL` or directly in `itemApi.js`).

**6.2** Push the updated code to GitHub.

**6.3** Deploy the frontend to Netlify or Vercel:
- Root directory: `frontend`
- Build command: `npm run build`
- Publish directory: `build`
- Add environment variable `REACT_APP_API_URL` if using it

**6.4** Visit your live frontend URL and verify the full stack is working:
- The item list loads from the live MongoDB database
- You can add a new item using the form
- The new item appears in the list immediately

> **Deliverable:** Live frontend URL. Creating an item on the live site must persist to MongoDB Atlas.

---

## Submission

Fill in and hand to your lab instructor before leaving:

| | URL |
|---|---|
| GitHub Repository | `https://github.com/` |
| Live Backend URL | `https://` |
| Live Frontend URL | `https://` |

**New field added:** ___________________________

**Field type:** ___________________________

---

## Marks Breakdown

| Task | Description | Marks |
|------|-------------|-------|
| Task 1 | Local Setup | 15 |
| Task 2 | Extend Data Model (backend) | 25 |
| Task 3 | Update Frontend | 25 |
| Task 4 | GitHub Repository | 10 |
| Task 5 | Backend Deployment | 15 |
| Task 6 | Frontend Deployment & Connection | 10 |
| **Total** | | **100** |

---

*Ensure you arrive 10 minutes before your scheduled lab time. Additional time will not be provided under any circumstances.*
