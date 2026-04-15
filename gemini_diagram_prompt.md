# Detailed Layer-by-Layer Prompts for Image Generation

Copy each of the prompts below into your image generator (Nanobanana / Gemini Advanced). I have broken them down "layer by layer" to force the AI to understand exactly how to position every element, color, and connection.

---

### 1. Architecture Diagram
**Prompt:**
> Generate a highly detailed system architecture diagram for a complex web application, structured layer by layer from left to right.
> **Background Layer:** A clean, professional light-gray canvas with a subtle engineering dot grid.
> **Presentation Layer (Left):** Draw modern UI icons representing a "React.js Frontend"—include a stylized desktop browser window and a smartphone mockup. Add labels for "Axios Client" and "Responsive UI".
> **Middle Tier Layer (Center):** Draw a large, dark-blue rectangular server block labeled "Node.js & Express API". Inside this block, create three smaller sub-modules labeled: "JWT Auth Middleware", "Maintenance Controller", and "Multer Image Upload Handler".
> **Data Storage Layer (Right):** Draw two distinct storage icons. One is a green 3D cylinder stack labeled "MongoDB (Mongoose)" for structured data. Below it, draw a standard file-folder icon labeled "Local Server Storage" for defect images.
> **Connection Layer:** Draw thick, smooth bidirectional arrows connecting the Presentation Layer to the Middle Tier (labeled "HTTP/REST API"), and from the Middle Tier to the Data Storage Layer (labeled "Database Queries & File Streams").

---

### 2. Data Flow Diagram (DFD Level 1)
**Prompt:**
> Generate a formal Level 1 Data Flow Diagram (DFD) for a Maintenance Software, organized radially layer by layer.
> **Entity Layer (Outer Perimeter):** Draw three distinct square-shaped nodes spaced evenly around the outside. Label them "System Admin", "Asset Manager", and "End User".
> **Process Layer (Center Radius):** Draw three circular nodes in the middle. Label the top circle "1.0 Process Authentication", the left circle "2.0 Handle Maintenance Requests", and the bottom circle "3.0 Manage Assets".
> **Data Store Layer (Inner Core):** Draw open-ended flat rectangles in the absolute center, acting as the database core. Label them "D1: Users", "D2: Maintenance", and "D3: Assets".
> **Data Flow Layer:** Draw directed arrows connecting the outside squares to the inner circles, with text labels floating on the arrows like "Login Credentials", "New Defect Report", or "Image File". Draw secondary arrows from the interior circles into the central core rectangles labeled "Save Record". Use a crisp, black-and-white enterprise schematic style.

---

### 3. UML Use Case Diagram
**Prompt:**
> Generate a strict UML Use Case Diagram, laid out horizontally layer by layer.
> **Boundary Layer:** In the center, draw a massive, thin rectangular bounding box representing the "System Perimeter", labeled "Asset & Maintenance System" at the top.
> **Actor Layer (Exterior):** Outside the box on the left, draw two stick-figure icons labeled "End User" and "Asset Manager". Outside on the right, draw one stick-figure labeled "Admin".
> **Use Case Layer (Interior):** Inside the bounding box, randomly distribute large oval shapes. Label them: "Login", "Create Maintenance Request", "Upload Defect Image", "Update Status", "Manage Assets", and "View Dashboard".
> **Association Layer:** Draw solid, straight black lines connecting the "End User" to "Create Maintenance Request" and "Upload Defect Image". Draw lines from "Asset Manager" to "Update Status" and "Manage Assets". Draw a line from "Admin" connecting to all of them. Keep the style stark, formal, and black-on-white.

---

### 4. Sequence Diagram
**Prompt:**
> Generate a detailed UML Sequence Diagram for an "Image Upload Workflow", constructed layer by layer vertically.
> **Lifeline Layer (Top & Background):** Across the top, draw four graphical boxes side-by-side: a User Icon (labeled "React UI"), a Gearbox Icon (labeled "Express API"), a File Icon (labeled "Multer Storage"), and a Cylinder (labeled "MongoDB"). Drop dashed vertical lines (lifelines) straight down from each.
> **Activation Layer:** Draw thin vertical rectangles (activation boxes) acting as highlighting on the dashed lines where active processing happens.
> **Message Progression Layer (Top to Bottom):** 
> 1. Draw a horizontal arrow from React UI to Express API. Label: "POST formData (Image + Text)".
> 2. Arrow from Express API to Multer Storage. Label: "Write Image File".
> 3. Dashed return arrow from Multer to Express API. Label: "File Path URL".
> 4. Arrow from Express API to MongoDB. Label: "INSERT Maintenance Record".
> 5. Dashed return arrow from MongoDB to Express API. Label: "Success 201".
> 6. Dashed return arrow from Express API to React UI. Label: "HTTP 200 OK".

---

### 5. Component Diagram
**Prompt:**
> Generate a software Component Diagram highlighting module dependencies, built layer by layer.
> **Frontend Layer (Top):** A large bounding box labeled "Client Subsystem". Inside, place three rectangular components with the classic two-pronged UML component icon on their left edges: "MaintenanceForm.jsx", "Dashboard.jsx", and "api.js (Axios)".
> **Backend API Layer (Middle):** A bounding box labeled "Backend Subsystem". Inside, place components: "AuthRouter", "MaintenanceRouter", "MulterMiddleware", and "MongooseModels".
> **Database Layer (Bottom):** A block labeled "Data Subsystem" containing a "MongoDB Engine" component.
> **Interface/Dependency Layer:** Connect "api.js" to the Backend using a "Lollipop and Socket" interface (a circle fitting into a half-circle) labeled "REST API". Draw dashed dependency arrows with open arrowheads pointing downwards from the Backend Mongoose component to the Data Subsystem. Use a sharp, blueprint-blue aesthetic.

---

### 6. ER Diagram (Entity-Relationship)
**Prompt:**
> Generate a logical Database ER Diagram, designed layer by layer focusing on entities and cardinality.
> **Entity Layer:** Draw three distinct, prominent rectangular boxes acting as database tables. Top box is "User". Bottom-left box is "Asset". Bottom-right box is "Maintenance".
> **Attribute Layer:** Inside the "User" box, list: ID (PK), Name, Email, Role. Inside "Asset", list: ID (PK), Name, Location, Manager_ID (FK). Inside "Maintenance", list: ID (PK), Asset_ID (FK), Requested_By (FK), Status, Image_Url.
> **Relationship Layer (Lines & Crow's Feet):** Draw a solid line connecting "User" to "Asset". The end touching Asset should split into three prongs (Crow's foot) to signify a One-to-Many relationship (One User manages Many Assets). Draw another line from "Asset" to "Maintenance" with a Crow's foot at the Maintenance end. Draw a line from "User" to "Maintenance" with a Crow's foot at the Maintenance end. Color code the Primary Keys in gold.

---

### 7. Schema Diagram
**Prompt:**
> Generate a visual NoSQL JSON Schema map, designed layer by layer as a high-tech holographic interface.
> **Frame Layer:** Draw three distinct glowing, dark-glass panels floating in a dark-mode environment.
> **Content Layer (Panel 1 - Users):** Write code-like text structure: `{ _id: ObjectId, name: String, email: String, role: Enum['admin', 'end_user'] }`.
> **Content Layer (Panel 2 - Assets):** Write text: `{ _id: ObjectId, name: String, location: String, manager: Ref('User') }`.
> **Content Layer (Panel 3 - Maintenance):** Write text: `{ _id: ObjectId, asset: Ref('Asset'), requestedBy: Ref('User'), imageUrl: String, status: String }`.
> **Connection Layer:** Instead of solid arrows, draw glowing, neon-colored bezier curves (like fiber optic cables) linking the `Ref('User')` text directly to the `_id` text of the User panel, and the `Ref('Asset')` text to the `_id` text of the Asset panel.

---

### 8. Table Structures
**Prompt:**
> Generate a visual representation of relational Table Structures, layered like an enterprise SQL management tool interface.
> **UI Frame Layer:** Render a polished, clean light-mode application window frame with a subtle shadow.
> **Header Layer:** Draw three prominent, horizontally aligned table grids. Give each table a dark, distinct header row: "Users Table", "Assets Master List", and "Maintenance Logs".
> **Grid Layer:** Give each table 4 distinct columns with contrasting vertical dividers. Users table columns: UserID | Name | Email | Role. Assets table columns: AssetID | Model Name | Assigned Manager | Location. Maintenance table columns: LogID | LinkedAsset | ReportedBy | Status.
> **Data Layer:** Fill the rows below the headers with generic, realistic-looking placeholder data to make the tables look fully populated and active. Focus entirely on clean grid alignment.

---

### 9. Relationship Mapping
**Prompt:**
> Generate a highly abstract, conceptual Relationship Mapping knowledge graph, built layer by layer.
> **Central Core Layer:** In the very dead center, draw a massive, glowing, 3D spherical node labeled "Physical Asset".
> **Orbiting Node Layer:** Surrounding the center sphere, draw slightly smaller spherical nodes. The top node is labeled "Asset Manager" (colored orange). The bottom nodes are a cluster labeled "Open Maintenance Requests" (colored red). A side node is labeled "Defect Image Artifacts" (colored blue).
> **Force-Directed Edge Layer:** Connect all the outer orbs to the central core orb using thick, curved, glowing beams of light.
> **Label Layer:** Float glowing text along the beams of light explaining the relationship: "Assigned To" pointing to the Manager, "Has Pending" pointing to Maintenance Requests, and "Attached Media" pointing to the Image Artifacts. The background should be a deeply dark, rich cyber-space gradient.
