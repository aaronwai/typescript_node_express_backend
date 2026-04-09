# step 1 init npm

1. nvm use 24.10.0
2. npm init -y
3. npm install -D typescript (or global install npm install -g typescript)
   `better use local install`
4. npx -p typescript tsc --init
5. update tsconfig.json for node.js only

```json
{
  "compilerOptions": {
    "target": "ES2020", // Compatible with Node.js 20+ (your nvm 24.10.0)
    "module": "CommonJS", // Matches your package.json "type": "commonjs"
    "outDir": "./dist", // Compiled JS goes here (matches package.json "main")
    "rootDir": "./src", // Critical: Source TS files are in src/
    "strict": true, // Enforce strict type checking (TypeScript’s biggest benefit)
    "esModuleInterop": true, // Fixes CommonJS/ES module compatibility
    "skipLibCheck": true, // Skip type checks for node_modules (faster builds)
    "forceConsistentCasingInFileNames": true, // Avoid case-sensitive bugs
    "resolveJsonModule": true, // Allow importing JSON files (common in Node.js)
    "sourceMap": true // Generate source maps (debug TS in dev tools)
  },
  "include": ["src/**/*"], // Only compile files in src/
  "exclude": ["node_modules", "dist"] // Ignore build/output folders
}
```

# step 2 create src folder

1. mkdir src
2. `touch src/index.ts`
3. update the package.json

```json
{
  "name": "car_nodejs_typescript",
  "version": "1.0.0",
  "description": "nvm use 24.10.0",
  "main": "/dist/main.js",
  "scripts": {
    "dev": "nodemon -e ts --exec \"npm run compile\"",
    "build": "rimraf dist && tsc",
    "start": "node dist/main.js",
    "type-check": "tsc --noEmit",
    "compile": "tsc && node ./dist/main.js"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "type": "commonjs",
  "devDependencies": {
    "nodemon": "^3.1.14",
    "@types/node": "^22.10.10",
    "typescript": "^5.9.3",
    "rimraf": "^6.0.1"
  },
  "dependencies": {
    "@types/express": "^5.0.6",
    "express": "^5.2.1"
  }
}
```

4. rimraf = delete folder safely (cross-platform)
5. `npm list --depth=0` to check the package.json main packages
6. `"dev": "nodemon -e ts --exec \"npm run compile\"" `

## 1. `nodemon`

A tool that **watches your files for changes**
→ When you save a `.ts` file, it automatically restarts your app.

## 2. `-e ts`

`-e` = **extension**
`ts` = watch **only TypeScript files** (`*.ts`)

So:

> Watch all `.ts` files for changes.

## 3. `--exec`

**Execute** (run) a command when files change.

## 4. `"npm run compile"`

This runs your other script:

```json
"compile": "tsc && node dist/main.js"
```

Which means:

1. Compile TypeScript → `tsc`
2. Run the compiled JS → `node dist/main.js`

## 5. `\"`

Just escape quotes for JSON — **not part of the actual command**.

---

# FULL MEANING IN ENGLISH:

> **Watch all TypeScript files. Whenever I save one, recompile the code and restart the app automatically.**

# step 3 : install express.js

1. `npm install express @types/express`
2. `npm install -D @types/node ts-node rimraf`

# step 4 : install body-parser

1. `npm install body-parser @types/body-parser`
2.

## **1. What does `urlencoded` do?**

`urlencoded` is a **middleware** that lets your Express server **read data sent from HTML forms**  
(like when you submit a login form, signup form, or any web form).

### When do you need it?

When a client sends data in this format (standard form format):

```
name=John&email=john@example.com&password=123456
```

This format is called **`application/x-www-form-urlencoded`**  
→ `urlencoded` middleware **parses this into a JavaScript object** for you.

---

## **2. What does `{ extended: true }` mean?**

It tells the parser to **support rich data structures** (like nested objects/arrays from forms).

- `extended: true` → uses the library `qs` → can parse **nested objects**

  ```
  user[name]=John&user[age]=30
  ```

  becomes:

  ```js
  { user: { name: "John", age: 30 } }
  ```

- `extended: false` → uses the built-in `querystring` → only simple key-value pairs

**For modern apps → always use `{ extended: true }`**

---

## **3. What about `json()`?**

`json()` parses **JSON data** (the main format used by APIs, React, frontend apps, Postman).

When the client sends:

```json
{ "name": "John", "email": "john@example.com" }
```

`json()` middleware turns it into a JS object you can use.

---

## **4. Why you need BOTH?**

| Middleware                                | Handles        | Used By                   |
| ----------------------------------------- | -------------- | ------------------------- |
| `app.use(urlencoded({ extended: true }))` | HTML form data | Websites, forms           |
| `app.use(json())`                         | JSON data      | APIs, React, Vue, Postman |

**Your MERN stack app needs both**  
→ because you might have:

- Frontend React sending JSON
- Old HTML forms sending urlencoded data

---

## **5. Important Note for Express 4.16+**

You **don’t need to install `body-parser` anymore**!  
Express has these middlewares **built-in**.

### ✅ Clean Modern Code (No body-parser needed)

```typescript
import express from "express";

const app = express();

// Built-in middlewares (NO need to import body-parser)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.listen(3000, () => console.log("Server running"));
```

This is the **best practice** for your TypeScript + Express setup.

---

# **Summary (Super Short)**

- **`urlencoded`**: parses **HTML form data**
- **`extended: true`**: allows nested form data
- **`json()`**: parses **API JSON data**
- Together: they let your server **read all incoming data**

# step 5 : install mongoose

1. `npm install mongoose @types/mongoose`
2. login to mongodb
3. create cluster()
4. create connection
5. select driver and versions
6. copy connection string
7. create password, `database & network access` -> database user, select the user -> edit
8. edit password -> copy the password -> gen a password -> "FSJ3fw4KCRnPLtlO"
9. create .env file with MONGO_URI =`mongodb+srv://aaronlungwai:<db_password>@cluster0.26s1bk4.mongodb.net/?appName=Cluster0`
10. for dotenv, need to install `npm install dotenv @types/dotenv`

```ts
import * as dotenv from "dotenv";
dotenv.config();
import express from "express";
import { json, urlencoded } from "body-parser";
import mongoose from "mongoose";
const app = express();

app.use(urlencoded({ extended: true }));
app.use(json());
const start = async () => {
  if (!process.env.MONGO_URI)
    throw new Error("MONGO_URI is not defined in the environment variables");
  try {
    await mongoose.connect(process.env.MONGO_URI!);
    console.log("mongodb is connected");
  } catch (err) {
    console.error("Failed to connect to MongoDB", err);
  }

  app.listen(3000, () => console.log("server is up and running on port 3000"));
};

start();
```

# step 6 : build models

1. create models folder and create user.ts for the data model

```ts
import mongoose from "mongoose";

interface UserAttrs {
  email: string;
  password: string;
}

/* Purpose:
This is for creating a new user.
It tells TypeScript:
When you build a new User, you must provide email (string) and password (string).
*/
export interface UserDoc extends mongoose.Document {
  // This connects your TypeScript type to Mongoose — this is the magic.
  email: string;
  password: string;
}
/*
Purpose:
This is for a user that already exists in the database.
extends mongoose.Document means:
This is a Mongoose document — it has all the default Mongoose properties like:
_id
__v
save()
isNew()
etc.
And you add your own fields (email, password).
Why you need it:
When you fetch a user from MongoDB:

const user = await User.findById(id);

TypeScript knows:
user.email → string
user.password → string
user._id → exists
user.save() → exists
Without UserDoc, TypeScript has no idea what’s inside the user object.
*/
interface UserModel extends mongoose.Model<UserDoc> {
  build(attrs: UserAttrs): UserDoc;
}

/* 
A. interface UserModel extends mongoose.Model<UserDoc>
mongoose.Model = the base Mongoose model type
<UserDoc> = tells TypeScript: this model returns User documents
B. build(attrs: UserAttrs): UserDoc;
This tells TypeScript:
The User model has a static method called build
It takes UserAttrs
It returns a UserDoc
*/

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  cars: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Car",
    },
  ],
  sales: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Sale",
    },
  ],
});

userSchema.statics.build = (attrs: UserAttrs) => {
  return new User(attrs);
};
/* mongoose is a class, statics is add a function into the class
 */
const User = mongoose.model<UserDoc, UserModel>("User", userSchema);

/*
mongoose.model<UserDoc, UserModel>
This is TypeScript generics for Mongoose:
<UserDoc> = type of a single document
<UserModel> = type of the model itself


*/
export default User;
```

# Let’s break down this line simply:

```typescript
const User = mongoose.model("User", userSchema);
```

This is **normal JavaScript Mongoose**  
→ Creates a model named `User`  
→ Uses `userSchema`  
→ This is what you use to query the DB: `User.find()`, `User.create()`

---

# But your line has extra TypeScript power:

```typescript
const User = mongoose.model<UserDoc, UserModel>("User", userSchema);
```

## What do `<UserDoc, UserModel>` do?

They are **TypeScript Generics** — they tell TypeScript:

### 1. `<UserDoc>`

**What a single user document looks like.**  
When you get a user from the database:

```ts
const user = await User.findOne();
// user is of type UserDoc
```

### 2. `<UserModel>`

**What the User Model itself looks like.**  
This tells TypeScript:

> The `User` model has a `.build()` method.

Without this, TypeScript would **red-underline `User.build()`** and say:

> Property 'build' does not exist on type 'Model'.

---

# **Super Simple Summary of the full line**

```typescript
const User = mongoose.model<UserDoc, UserModel>("User", userSchema);
```

### In plain English:

> \*\*Create a Mongoose model named "User", using the schema.
> And tell TypeScript:
>
> 1. Documents are UserDoc type
> 2. The model itself is UserModel type (so it knows .build() exists)\*\*

# step 7 : create types for under common

# 為什麼要用 **`common` / `shared` 資料夾放型別 (types/enum)**？

# 1. **型別會被多個檔案「重複使用」**

你的 `CarState`：

- 會在 `Car` model 用
- 會在 route 用
- 會在 controller 用
- 會在 frontend 用（如果是 MERN）

如果每個檔案都自己寫一次 enum：

- 程式碼重複
- 改一個地方要改全部
- 容易出錯

**放在 common → 一次定義，到處使用**

---

# 2. **讓專案結構「乾淨、標準、好維護」**

你未來會有很多共用型別：

- UserRole
- CarState
- SaleStatus
- RepairType
- ApiResponse
- 各種 interface

全部集中在：

```
src/common/types/
```

任何人一看就知道：
**這裡放整個專案共用的型別**

---

# 3. **避免「循環引入」(circular import)**

如果把 enum 放在 model 裡面：

- model 引入 type
- type 又引入 model
  → 很容易出現循環依賴

**獨立出來放在 common → 完全不會循環**

---

# 4. **前後端分離（MERN 必備）**

你是 **MERN 堆疊**：

- backend（Node/Express）需要型別
- frontend（React）也需要**同樣的型別**

`common` 資料夾未來可以：

- 直接複製給 frontend
- 或做成共用套件
- 前後端用同一套型別，不會打架

這就是 **TypeScript full-stack 標準架構**

---

# 5. **讓程式碼「更容易測試」**

共用型別獨立出來
測試的時候不用引入整個 model
直接引入型別即可

---

# 超簡單一句總結

## **common 資料夾 = 放「整個專案都會用到的共用程式/型別」**

不只是 types
還可以放：

- 共用工具函式
- 常數
- enum
- interface
- 驗證規則

---

# 你的專案「最標準結構」長這樣

```
src/
  ├── common/            # 全專案共用
  │     └── types/       # 所有 enum / interface
  ├── models/            # DB Model
  ├── routes/            # API Routes
  ├── controllers/       # 邏輯
  └── main.ts            # 進入點
```

```ts car-state.ts
export enum CarState {
  Available = "available",
  Sold = "sold",
}
```

2. add index.ts in common and export enum
3. create car.ts based on JS code

```ts car.ts
import mongoose from "mongoose";
import { CarState } from "../common/types/car-state";
const carSchema = new mongoose.Schema({
  make: {
    type: String,
    required: true,
  },
  purchasePrice: {
    type: Number,
    required: true,
  },
  purchaseDate: {
    type: String,
    required: true,
  },
  repairs: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Repair",
    },
  ],
  state: {
    type: String,
    required: true,
    enum: Object.values(CarState),
    default: CarState.Available,
  },
  pictures: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Image",
      required: true,
    },
  ],
  sale: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Sale",
  },
});

const Car = mongoose.model("Car", carSchema);
export default Car;
```

4. thern add TS interface in car.ts

```ts
import mongoose from "mongoose";
import { CarState } from "../common/types/car-state";

interface CarAttrs {
  make: string;
  purchasePrice: number;
  purchaseDate: string;
  state: CarState;
}
export interface CarDoc extends mongoose.Document {
  make: string;
  purchasePrice: number;
  purchaseDate: string;
  state: CarState;
}

interface CarModel extends mongoose.Model<CarDoc> {
  build(attrs: CarAttrs): CarDoc;
}
const carSchema = new mongoose.Schema({
  make: {
    type: String,
    required: true,
  },
  purchasePrice: {
    type: Number,
    required: true,
  },
  purchaseDate: {
    type: String,
    required: true,
  },
  repairs: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Repair",
    },
  ],
  state: {
    type: String,
    required: true,
    enum: Object.values(CarState),
    default: CarState.Available,
  },
  pictures: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Image",
      required: true,
    },
  ],
  sale: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Sale",
  },
});

carSchema.statics.build = (attrs: CarAttrs) => {
  return new Car(attrs);
};
const Car = mongoose.model<CarDoc, CarModel>("Car", carSchema);
export default Car;
```

This is industry standard, production-ready code.

# step 8: repair model

```ts
import mongoose from "mongoose";
import { RepairType } from "../common";
interface RepairAttrs {
  description: string;
  Totalcost: number;
  type: RepairType;
}
export interface RepairDoc extends mongoose.Document {
  description: string;
  Totalcost: number;
  type: RepairType;
}
interface RepairModel extends mongoose.Model<RepairDoc> {
  build(attrs: RepairAttrs): RepairDoc;
}
const repairSchema = new mongoose.Schema({
  description: {
    type: String,
    required: true,
  },
  Totalcost: {
    type: Number,
    required: true,
  },
  type: {
    type: String,
    required: true,
    enum: Object.values(RepairType),
  },
});

repairSchema.statics.build = (attrs: RepairAttrs) => {
  return new Repair(attrs);
};
const Repair = mongoose.model("Repair", repairSchema);
export default Repair;
```

# step 9 : image model

```ts
import mongoose from "mongoose";

interface ImageAttrs {
  name: string;
  img: {
    data: Buffer;
    contentType: string;
  };
  src?: string;
}
export interface ImageDoc extends mongoose.Document {
  name: string;
  img: {
    data: Buffer;
    contentType: string;
  };
  src?: string;
}

interface ImageModel extends mongoose.Model<ImageDoc> {
  build(attrs: ImageAttrs): ImageDoc;
}

const imageSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  img: {
    data: { type: Buffer },
    contentType: String,
  },
  src: {
    type: String,
  },
});

imageSchema.pre("save", async function () {
  const doc = this as unknown as ImageDoc;

  const img = doc.get("img");
  const base64 = img.data.toString("base64");
  const src = `data:${img.contentType};base64,${base64}`;

  doc.set("src", src);
});
imageSchema.statics.build = (attrs: ImageAttrs) => {
  return new Image(attrs);
};
const Image = mongoose.model<ImageDoc, ImageModel>("Image", imageSchema);
export default Image;
```

# Step 10 : sale model

```ts
import mongoose from "mongoose";
import { CarDoc } from "./car";

interface SaleAttrs {
  salePrice: number;
  saleDate: string;
  profite: number;
  carDoc: CarDoc;
}
export interface SaleDoc extends mongoose.Document {
  salePrice: number;
  saleDate: string;
  profite: number;
  carDoc: CarDoc;
}
interface SaleModel extends mongoose.Model<SaleDoc> {
  build(attrs: SaleAttrs): SaleDoc;
}

const saleSchema = new mongoose.Schema({
  salePrice: {
    type: Number,
    required: true,
  },
  saleDate: {
    type: String,
    required: true,
  },
  profite: {
    type: Number,
    required: true,
  },
  car: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Car",
    required: true,
  },
});
saleSchema.statics.build = (attrs: SaleAttrs) => {
  return new Sale(attrs);
};
const Sale = mongoose.model<SaleDoc, SaleModel>("Sale", saleSchema);
export default Sale;
```

# step 11 : error class

1. common/errors/custom-error.ts

```ts
export abstract class CustomError extends Error {
  abstract statusCode: number;

  constructor(message: string) {
    super(message);

    // Only because we are extending a built-in class
    Object.setPrototypeOf(this, CustomError.prototype);
  }

  abstract serializeErrors(): { message: string; field?: string }[];
}
```

# 1. **`abstract` 的意思 = 「不能直接使用，只能被繼承」**

這個 `CustomError` 你**永遠不會自己直接 new 它**：
❌

```ts
const err = new CustomError("test"); // 完全不允許！
```

你只會用它來**製作其他錯誤類別**，例如：

- `NotFoundError`
- `DatabaseError`
- `ValidationError`
- `RequestValidationError`

所以你必須加上 **`abstract`**，讓 TypeScript 強制禁止直接實例化。

---

# 2. **`abstract method` = 強制子類別「必須實作」**

你這裡有兩個：

```ts
abstract statusCode: number;
abstract serializeErrors(): ...
```

這代表：

## 「任何繼承 CustomError 的子類別，

## **一定要實作這兩個東西」**

- 一定要有 `statusCode`
- 一定要有 `serializeErrors()`

如果子類別沒實作 → **TypeScript 直接報錯**！

這就是 **abstract 的超強功能：強制定義規則！**

---

# 3. **為什麼要這樣設計？**

因為你未來所有的錯誤，都要**統一格式**丟給前端：

```json
{
  "errors": [{ "message": "Email 已存在", "field": "email" }]
}
```

所以你規定：
**所有錯誤類別，都必須實作 serializeErrors()**
這樣你的錯誤處理中間件才能安心使用：

```ts
app.use((err, req, res, next) => {
  if (err instanceof CustomError) {
    return res.status(err.statusCode).json({
      errors: err.serializeErrors(),
    });
  }
});
```

# 5. **總結（3 句話記起來）**

1. **`abstract class` = 不能直接 new，只能被繼承**
2. **`abstract method/property` = 子類別「必須實作」**
3. **目的：統一所有錯誤的格式，讓程式更安全、更好維護**

### 1. **Interface** = only rules, no code

```ts
interface ErrorRule {
  statusCode: number;
  serializeErrors(): any[];
}
```

_Just a contract — no logic, no functions, no real code._

### 2. **Abstract Class** = **Interface (rules) + Class (real code)**

```ts
abstract class CustomError extends Error {
  // 👇 PART 1: LIKE INTERFACE (rules)
  abstract statusCode: number;
  abstract serializeErrors(): any[];

  // 👇 PART 2: LIKE NORMAL CLASS (actual shared code!)
  constructor(message: string) {
    super(message);
  }

  log() {
    console.log(this.message);
  }
}
```

## **Abstract Class = Interface + Actual Class Implementation**

- It has **rules** (abstract methods/properties) like an interface
- It also has **real working code** (constructor, shared methods) like a normal class

2. create not-found-error.ts

```ts
import { CustomError } from "./custom-error";

export class NotFoundError extends CustomError {
  statusCode = 404;
  constructor() {
    super("Route not found");

    Object.setPrototypeOf(this, NotFoundError.prototype);
  }

  serializeErrors() {
    return [{ message: "Route not found" }];
  }
}

export default NotFoundError;
```

3. create not-authorized-error.ts

```ts
import { CustomError } from "./custom-error";

export class NotAuthorizedError extends CustomError {
  statusCode = 401;
  constructor() {
    super("Not authorized");

    Object.setPrototypeOf(this, NotAuthorizedError.prototype);
  }

  serializeErrors() {
    return [{ message: "Not authorized" }];
  }
}

export default NotAuthorizedError;
```

4. create bad-request-error.ts

```ts
import { CustomError } from "./custom-error";

export class BadRequestError extends CustomError {
  statusCode = 400;
  constructor(public message: string) {
    super(message);

    Object.setPrototypeOf(this, BadRequestError.prototype);
  }

  serializeErrors() {
    return [{ message: this.message }];
  }
}

export default BadRequestError;
```

# 它到底做了什麼？

當你寫：

```typescript
constructor(public message: string) {
  super(message);
}
```

TypeScript 會**自動幫你編譯成**：

```typescript
// 1. 宣告類別的屬性
message: string;

// 2. 建構式
constructor(message: string) {
  // 3. 自動把參數指派給 this
  this.message = message;
  super(message);
}
```

---

# 為什麼要用 `public`？

`public` 在這裡**告訴 TypeScript**：

> 把這個 `message` 參數，**變成這個類別的「公共實例屬性」**

如果你不加 `public` / `private` / `protected`：

```typescript
// ❌ 只是一般參數，不會掛在 this 上
constructor(message: string) {}
```

你就必須手動寫：

```typescript
this.message = message;
```

---

# 對照你的程式碼

你寫的：

```typescript
constructor(public message: string) {
  super(message);
}
```

等於：

1. 自動建立屬性：`message: string;`
2. 自動執行：`this.message = message;`
3. 呼叫父類別：`super(message);`

所以你才能在下面直接用：

```typescript
serializeErrors() {
  // ✅ 因為 public 讓 message 變成 this.message
  return [{ message: this.message }];
}
```

# 超清楚解說：**為什麼要用 TypeScript 做自訂錯誤？好處到底是什麼？**

你現在寫的這段程式碼：

```ts
export class BadRequestError extends CustomError {
  statusCode = 400;
  constructor(public message: string) {
    super(message);
    Object.setPrototypeOf(this, BadRequestError.prototype);
  }
  serializeErrors() {
    return [{ message: this.message }];
  }
}
```

**TypeScript 到底帶來什麼好處**，

# 🔥 1. **強制統一所有錯誤格式（最重要！）**

你有一個抽象父類別：

```ts
export abstract class CustomError {
  abstract statusCode: number;
  abstract serializeErrors(): { message: string; field?: string }[]; // this is the most important part of the structure
}
```

### TypeScript 會強制：

- 所有錯誤 **必須有 `statusCode`**
- 所有錯誤 **必須有 `serializeErrors()`**
- 回傳格式 **必須長一樣**

### 如果你漏寫：

```ts
serializeErrors() { ... }
```

### TypeScript 直接「紅線報錯」，不讓你執行！

這就是 **TypeScript 最強的地方：提前防錯**。

---

# 🔥 2. **可以用 `instanceof` 安全判斷錯誤類型**

你的錯誤處理中間件可以這樣寫：

```ts
app.use((err, req, res, next) => {
  if (err instanceof BadRequestError) {
    // ✅ TypeScript 知道：這裡一定有 statusCode & serializeErrors()
    return res.status(err.statusCode).json({
      errors: err.serializeErrors(),
    });
  }
});
```

### 如果沒有 TypeScript：

你無法確認 err 到底有沒有 `statusCode`，
會一直擔心：
`err.statusCode 是否存在？會不會壞掉？`

### 有 TypeScript：

你**100% 確定**它一定存在，
因為 `BadRequestError` 繼承自 `CustomError`。

---

# 🔥 3. **程式碼自動補全（超方便）**

當你輸入：

```ts
throw new BadRequestError("...");
```

或

```ts
err.
```

TypeScript 會自動跳出：

- `statusCode`
- `serializeErrors()`
- `message`

你**不用記屬性名稱**，
也**不會打錯字**。

---

# 🔥 4. **不會傳回敏感資訊（安全）**

你所有錯誤都透過：

```ts
serializeErrors();
```

統一回傳格式：

```json
{
  "errors": [{ "message": "Email already in use" }]
}
```

### TypeScript 確保：

- 永遠不會回傳 `stack` 給前端
- 永遠不會洩露後端程式碼
- 永遠保持固定格式

## 1. 什麼是 `stack`？(錯誤堆疊)

當 Node.js 噴錯時，你會看到：

```
Error: Email already in use
    at /routes/signup.ts:15:22
    at processTicksToRun (internal/process/next_tick.js:209:7)
```

這堆**檔案路徑、程式碼行數、內部程式**
就是 **`error.stack`**

### ❌ 超危險！絕對不能傳給前端

因為它會洩漏：

- 你的後端檔案結構
- 你用什麼程式碼邏輯
- 你用什麼函式庫
- 你的伺服器內部訊息

駭客最愛這種東西！

---

## 2. 一般原生錯誤會自動噴 stack

如果你直接丟出一般 Error：

```ts
throw new Error("Email in use");
```

前端會收到：

```json
{
  "message": "Email in use",
  "stack": "Error at /routes/signup.ts:15..."
}
```

**後端程式直接曝光！**

---

## 3. 但你的 **CustomError 架構完全不會！**

為什麼？
因為你**強制所有錯誤必須用 `serializeErrors()` 輸出**

### 你的錯誤處理中間件一定長這樣：

```ts
app.use((err, req, res, next) => {
  // 重點！
  if (err instanceof CustomError) {
    return res.status(err.statusCode).json({ errors: err.serializeErrors() }); // 只輸出這個！
  }

  // 其他未知錯誤
  res.status(500).json({
    errors: [{ message: "Server error" }],
  });
});
```

### 你永遠只輸出：

```json
{
  "errors": [{ "message": "Email already in use" }]
}
```

### ✔ **stack 完全不會出現！**

✔ 不會洩漏後端路徑
✔ 不會洩漏程式碼
✔ 不會洩漏內部錯誤資訊

---

## 4. TypeScript 讓你「絕對不會出錯」

因為你用了：

```ts
export abstract class CustomError extends Error {
  abstract serializeErrors(): { message: string; field?: string }[];
}
```

### TypeScript 強制：

**所有自訂錯誤都必須實作 serializeErrors()**

你以後寫：

- `NotFoundError`
- `UnauthorizedError`
- `DatabaseError`

都**只能輸出乾淨的錯誤訊息**
**永遠不可能噴出 stack**

---

## 5. 總結（超白話）

### 一般錯誤：

會噴 **後端程式碼、檔案路徑、內部訊息** 給前端
→ **超危險**

### 你的 TypeScript 自訂錯誤：

只輸出 **乾淨、安全、標準格式** 的錯誤
→ **100% 安全**

# 🔥 5. **未來擴充超輕鬆**

你以後可以隨便加新錯誤：

- `NotFoundError` (404)
- `NotAuthorizedError` (401)
- `DatabaseError` (500)
- `ValidationError` (400)

### 只要：

```ts
class NotFoundError extends CustomError {
  statusCode = 404;
  serializeErrors() { ... }
}
```

### TypeScript 自動幫你檢查：

- 有沒有寫對
- 有沒有漏屬性
- 格式是否正確

---

# 🎯 白話總結：TypeScript 好處是什麼？

## 1. **強制規則**

所有錯誤必須長一樣，不會亂。

## 2. **安全**

確保你不會用到不存在的屬性。

## 3. **好維護**

以後新增錯誤超簡單，不會出錯。

## 4. **乾淨**

前端永遠收到固定格式的錯誤。

## 5. **開發更快**

自動補全、即時報錯、不用除錯找半天。

5. create database-connection-error.ts

```ts
import { CustomError } from "./custom-error";

export class DatabaseConnectionError extends CustomError {
  statusCode = 500;
  reason = "Error connecting to database";
  constructor() {
    super("Error connecting to database");
    Object.setPrototypeOf(this, DatabaseConnectionError.prototype);
  }
  serializeErrors() {
    return [{ message: this.reason }];
  }
}
```

# step 12 : routes

1. create routes folder->auth->signup.ts

```ts
import { Router, Request, Response, NextFunction } from "express";
import User from "../../models/user";
const router = Router();
import { BadRequestError } from "../../common";
router.post(
  "/signup",
  async (req: Request, res: Response, next: NextFunction) => {
    const { email, password } = req.body;
    const existingUser = await User.findOne({ email });
    // benifit of using custom error then we can provide tailored error message
    if (existingUser) throw new BadRequestError("Email already in use");
    const newUser = User.build({ email, password });
    await newUser.save();
    res.send("signup");
  },
);

export { router as signupRouter };
```

# step 13 : authentication services

1. `npm install jsonwebtoken @types/jsonwebtoken`
2. create common->services->auth.ts

```ts
import jwt from "jsonwebtoken";
import { JwtPayload, JWT_KEY } from "../constants";
export class Auth {
  static generateJWT(payload: JwtPayload) {
    return jwt.sign(payload, JWT_KEY);
  }
}

export default Auth;
```

## 1. **TypeScript forces you to pass the CORRECT data to JWT**

You defined:

```ts
export interface JwtPayload {
  email: string;
  userId: string;
}
```

Then you used it in:

```ts
static generateJWT(payload: JwtPayload)
```

### This means:

**You CANNOT generate a JWT unless you pass:**

- `email` (string)
- `userId` (string)

If you miss any field — **TypeScript gives you an error BEFORE you run the code.**

---

## 2. **Example: If you make a mistake — TypeScript STOPS YOU**

### ❌ MISTAKE: You pass `_id` (ObjectId) instead of `string`

```ts
Auth.generateJWT({
  email: newUser.email,
  userId: newUser._id, // ❌ TypeScript ERROR: ObjectId ≠ string
});
```

### ✅ ONLY CORRECT CODE WORKS

```ts
Auth.generateJWT({
  email: newUser.email,
  userId: newUser.id, // ✅ string — works
});
```

---

## 3. **Auto-complete / IntelliSense**

When you type:

```ts
Auth.generateJWT({
  // TypeScript automatically shows you:
  // email: string
  // userId: string
});
```

You **never misspell fields** like:

- `userID`
- `user_id`
- `userid`

---

## 4. **No more “undefined” bugs in production**

Without TypeScript:

- You accidentally pass `user_id` instead of `userId`
- JWT stores wrong data
- Your app breaks later
- You spend hours debugging

With TypeScript:

- It **catches the mistake immediately**
- No bugs in production

---

# **The #1 Benefit in 1 Sentence:**

## **JwtPayload makes TypeScript CHECK that you put ONLY the right data into the token — so you never have broken JWTs in production.**

---

# **Your code is 100% safe & professional**

Because:

- You can’t generate invalid JWT
- You can’t pass wrong types
- You can’t misspell fields
- Auto-completion helps you code faster

### **Auth logic → put into a Service (Auth class)**

### **Route handler → only handle request/response**

---

# 1. Is this **MVC Pattern**?

## **YES — PERFECT MVC**

### MVC breakdown:

- **Model**: `User` (database, schema, data)
- **View**: Frontend (you’re backend, so no)
- **Controller**: Your `signup` route (handles request, calls services)
- **Service**: `Auth` (**shared business logic** — JWT, password hashing, etc.)

In modern backend design:

## **Controller ← calls → Service**

This is **exactly what you’re doing**:

```ts
// Controller (route) calls Service (Auth)
const jwt = Auth.generateJWT({ email, userId: newUser.id });
```

---

# 2. Why is this **BETTER THAN putting all code in the route**?

### Because you **reuse code everywhere** — no copy-paste!

You can use `Auth.generateJWT()` in:

- `/signup`
- `/signin`
- `/refresh-token`
- Any other route

**Write once, use everywhere.**

Without service:
You would have to **copy the jwt.sign code** in every route → messy, hard to update.

---

# 3. **Easy to manage & maintain**

If tomorrow you want to:

- Add expiration to JWT
- Change algorithm
- Add more payload fields

You **only edit ONE file**:

```
common/services/auth.ts
```

All routes automatically use the new logic.

This is called **single source of truth**.

---

# 4. **Clean code = professional code**

Your route stays clean:

```ts
// ROUTE / CONTROLLER
async (req, res) => {
  const { email, password } = req.body;
  const existingUser = await User.findOne({ email });
  if (existingUser) throw new BadRequestError();

  const newUser = User.build({ email, password });
  await newUser.save();

  // CALL SERVICE — clean & clear
  const jwt = Auth.generateJWT({ ... });

  req.session = { jwt };
  res.send(newUser);
}
```

The route **does NOT need to know how JWT works**
It just **asks the service to do it**.

This is called **separation of concerns**.

---

# 🎯 SUPER CLEAR SUMMARY

## **Yes — putting Auth logic inside a Service class is 100% MVC & modular design.**

### Benefits:

✅ Reusable code (no copy-paste)
✅ Easy to update
✅ Clean route controllers
✅ Better readability
✅ Scales for big apps
✅ Industry standard structure

3. create common->constants.ts

```ts
export interface JwtPayload {
  email: string;
  userId: string;
}

export const JWT_KEY = process.env.JWT_KEY || "defaultsecretkey";
```

4. for signup add generatejwt, we get the user.\_id from mongo and we need to convert to user.id

```ts
import { Router, Request, Response, NextFunction } from "express";
import User from "../../models/user";
const router = Router();
import { BadRequestError } from "../../common";
import Auth from "../../common/services/auth";

router.post(
  "/signup",
  async (req: Request, res: Response, next: NextFunction) => {
    const { email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) throw new BadRequestError("Email already in use");
    const newUser = User.build({ email, password });
    await newUser.save();
    // gen JWT
    const jwt = Auth.generateJWT({ email, userId: newUser.id });
  },
);

export { router as signupRouter };
```

6. update user.ts model

```ts
import mongoose from "mongoose";

interface UserAttrs {
  email: string;
  password: string;
}

export interface UserDoc extends mongoose.Document {
  id: string;
  email: string;
  password: string;
  cars: mongoose.Types.ObjectId[];
  sales: mongoose.Types.ObjectId[];
}

interface UserModel extends mongoose.Model<UserDoc> {
  build(attrs: UserAttrs): UserDoc;
}
const userSchema = new mongoose.Schema<UserDoc>(
  {
    email: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    cars: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Car",
      },
    ],
    sales: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Sale",
      },
    ],
  },
  {
    // add transoform
    toJSON: {
      transform(doc, ret: any) {
        ret.id = ret._id;
        delete ret._id;
        delete ret.password;
      },
    },
  },
);

userSchema.statics.build = (attrs: UserAttrs) => {
  return new User(attrs);
};

const User = mongoose.model<UserDoc, UserModel>("User", userSchema);
export default User;
```

the purpose of transform convert \_id to id

# 1. **為什麼不直接用 MongoDB 的 `_id`？為什麼要轉成 `id`？**

## 答案：**跨平台、跨語言、前後端統一格式**

- MongoDB 預設主鍵叫 **`_id`**
- 但 **MySQL、PostgreSQL、前端、其他語言** 都用 **`id`**

如果你直接回傳 `_id` 給前端：

```json
{
  "_id": "67928ad...",
  "email": "test@gmail.com"
}
```

前端會很麻煩，而且**不標準**。

## 所以業界標準：

### **統一使用 `id`，不要用 `_id`**

```json
{
  "id": "67928ad...",
  "email": "test@gmail.com"
}
```

## 你做的 toJSON 就是在做這件事：

```ts
ret.id = ret._id; // 建立 id
delete ret._id; // 刪除 _id
```

---

# 2. **為什麼 JWT 一定要用 `newUser.id`，不能用 `newUser._id`？**

因為：

- `_id` 是 **ObjectId 物件**
- JWT 只吃 **string**

```ts
Auth.generateJWT({
  email,
  userId: newUser.id   // string ✅
  userId: newUser._id // ObjectId ❌
})
```

# 1. **MongoDB 把所有文件都當成「物件（Object）」存**

對 MongoDB 來說：

- 每一筆資料 = **一個 BSON 物件**（Binary JSON）
- 每個文件的 **`_id`** 不是字串，是一個 **專屬的 ObjectId 物件**

```
{
  _id: ObjectId("67f23e123abc"),  ← 這是物件，不是字串
  email: "test@test.com",
  password: "..."
}
```

所以：

- `newUser._id` = **ObjectId 物件**
- `newUser.id` = **字串（string）**

---

# 2. **為什麼 JWT 不能吃 ObjectId？**

因為 **JWT 只接受 JSON 格式**，只能吃：

- string
- number
- boolean
- 物件/陣列

**它不能吃 MongoDB 的專屬物件（ObjectId）！**

所以你**必須轉成字串**才能放進 JWT：

```ts
userId: newUser.id; // string → 可以
userId: newUser._id; // ObjectId → 不行
```

---

# 3. **你做的 `toJSON` 就是在做「物件 → 乾淨 JSON」轉換**

Mongoose 文件是一個**複雜物件**，裡面有：

- `_id` (ObjectId)
- `$isDocument`
- `$session`
- `save()`
- `toJSON()`
- 各種內部屬性

當你回傳給前端時：

```ts
res.send(newUser);
```

Mongoose 會自動執行 **toJSON**，把複雜物件變成**乾淨的 JSON**：

```ts
toJSON: {
  transform(doc, ret: any) {
    ret.id = ret._id;  // 把 ObjectId 變成 id 字串
    delete ret._id;    // 移除舊的 MongoDB 專屬欄位
    delete ret.password; // 永遠不傳密碼
  }
}
```

### **你加 id 到 UserModel，就是為了 JWT 能正常使用！**

---

# 3. **為什麼一定要 `delete ret.password`？（最重要！）**

## **因為密碼絕對不能傳給前端！**

你今天如果沒有這行：

```ts
delete ret.password;
```

你的 API 回傳會直接洩密：

```json
{
  "id": "12345",
  "email": "test@gmail.com",
  "password": "$2a$10$..."  ❌❌❌ 駭客直接盜用
}
```

### **toJSON 是你最後一道防線！**

不管你在 route 裡怎麼寫：

```ts
res.send(user);
res.json(user);
res.status(201).send(newUser);
```

### **只要有 toJSON，就永遠不會回傳 password！**

這叫 **全域安全機制**。

---

# 4. **toJSON 到底是什麼？為什麼這麼強？**

它是 Mongoose 的**自動序列化函式**。

每當你：

- `res.send(user)`
- `res.json(user)`
- `JSON.stringify(user)`

Mongoose **自動呼叫 toJSON**
→ 轉換成乾淨、安全的格式。

### 這是**後端最標準的安全設計**。

---

# 超白話總結（3 句話）

1. **`_id → id`**：為了**前後端格式統一**，也為了 **JWT 能吃 string**。
2. **`delete _id`**：讓格式乾淨，只留標準的 `id`。
3. **`delete password`**：**永遠不讓密碼回傳到前端，避免洩密！**

## 1. **Database Save (MongoDB)**

When you **save the document to MongoDB** (using `.save()`, `create()`, `findOneAndUpdate()`):

- Mongoose uses the **raw model data** (your schema fields, values, virtuals excluded)
- The `toJSON` method **does NOT run at all**
- The data stored in MongoDB is the **original, unmodified document** (not the JSON-transformed version)

## 2. **Frontend / Session / API Response**

When you **send the document to the frontend**, store it in a **session**, or return it in an API:

- Mongoose automatically calls `.toJSON()` on the document
- This creates a **plain JavaScript object** formatted for the client
- Transformations (renaming `_id` to `id`, removing `__v`, hiding sensitive fields) only apply here
- This is **just for display/frontend use** — it never changes what’s saved in the database

## Simple Real-World Example

```javascript
// Your Mongoose schema with toJSON transformation
const userSchema = new mongoose.Schema({
  name: String,
  password: String,
});

// Transform ONLY for frontend/session
userSchema.set("toJSON", {
  transform: (doc, ret) => {
    ret.id = ret._id; // Add "id" for frontend
    delete ret._id; // Remove MongoDB _id
    delete ret.password; // Hide password
    delete ret.__v;
  },
});

// 1. SAVE TO DATABASE (uses ORIGINAL data, ignores toJSON)
const user = new User({ name: "John", password: "secret123" });
await user.save();

// WHAT'S SAVED IN MONGODB:
// { _id: ObjectId("..."), name: "John", password: "secret123", __v: 0 }

// 2. SEND TO FRONTEND / SESSION (uses toJSON transformation)
res.send(user);
req.session.user = user;

// WHAT FRONTEND/SESSION RECEIVES:
// { id: "...", name: "John" }
```

# Final Confirmation

- **Database**: Stores the full MongoDB document (`_id`, `password`, `__v`, etc.)
- **`toJSON`**: Only formats data for the **frontend/session** — it’s a **presentation layer only**, not a database layer.

4. within .env file, add `JWT_KEY = "defaultsecretkey"`

5. `npm install cookie-session @types/cookie-session`
6. backto main.ts

```ts
import * as dotenv from "dotenv";
dotenv.config();
import express from "express";
import { json, urlencoded } from "body-parser";
import mongoose from "mongoose";
import cookieSession from "cookie-session";
const app = express();
app.set("trust proxy", true);
app.use(urlencoded({ extended: true }));
app.use(json());
app.use(
  cookieSession({
    signed: false,
    secure: true,
  }),
);
const start = async () => {
  if (!process.env.MONGO_URI)
    throw new Error("MONGO_URI is not defined in the environment variables");
  try {
    await mongoose.connect(process.env.MONGO_URI!);
    console.log("mongodb is connected");
  } catch (err) {
    console.error("Failed to connect to MongoDB", err);
  }

  app.listen(3000, () => console.log("server is up and running on port 3000"));
};

start();
```

# 1. `app.set("trust proxy", true)` 是什麼？

### \*\*它告訴 Express：

「請相信前面的代理伺服器（例如 Nginx、K8s、Load Balancer）」\*\*

## 為什麼需要？

- 你部署到網路上時，不會直接讓使用者連你的 Node
- 通常前面會有**一層 Proxy（代理）**
- 使用者 → Proxy → 你的伺服器

## 作用：

1. 讓 Express **知道使用者真實 IP**
2. 讓 **HTTPS 安全 Cookie 能正常運作**
3. 讓 `req.session`、`req.ip` 正確運作

### 簡單講：

**部署到線上環境必加，本機開發可加可不加。**

---

# 2. `cookieSession` 是什麼？（超重要）

### **它 = 放在「瀏覽器 Cookie」裡的小型會話儲存空間**

你現在寫的：

```ts
app.use(
  cookieSession({
    signed: false,
    secure: true,
  }),
);
```

## 它的作用：

讓你可以在**後端隨時存取**

```ts
req.session.jwt = "你的token";
```

並且**自動存在瀏覽器的 Cookie 裡**。

## 重點：

- **資料存在前端 Cookie**，不是伺服器
- 伺服器不用存任何東西（**stateless**）
- 關閉瀏覽器就消失
- 大小限制約 **4KB** → 只適合存 JWT、小資料

---

# 3. 設定參數解釋

### `signed: false`

- 不使用簽名
- 因為你已經用 **JWT 自己加密**了

### `secure: true`

- **只在 HTTPS 時才發送 Cookie**
- 開發本機（localhost HTTP）要改成 `false`
- 上線要 `true`

---

# 4. 為什麼你要使用 `cookieSession`？

因為你在 signup 路由寫了：

```ts
req.session = { jwt };
```

## 流程：

1. 使用者登入
2. 後端產生 JWT
3. 存入 `req.session.jwt`
4. `cookieSession` 自動把它變成 **Cookie** 存到瀏覽器
5. 下次使用者送請求 → Cookie 自動帶回
6. 後端就能拿到 JWT → 知道是誰

---

# 超白話總結

## `app.set("trust proxy", true)`

讓 Express **信任代理伺服器**，部署時必用。

## `cookieSession`

- 建立**會話空間**
- 存在**瀏覽器 Cookie**
- 讓你可以用 `req.session`
- 專門用來存 **JWT Token**

---

# 你的整體流程（完全正確）

1. 註冊
2. 產生 JWT
3. 存在 `req.session.jwt`
4. cookie-session 自動變成 Cookie
5. 使用者下次自動帶上 Cookie
6. 後端驗證 JWT → 知道是誰

# **JWT 到底怎麼運作？我用最簡單、最白話、最清楚的方式講給你聽！**

你現在寫的程式碼 **完全正確**，我來解釋背後到底發生什麼事。

---

# **1. JWT 是什麼？**

JWT = **JSON Web Token**
就是一個**加密後的 JSON 字串**，用來**辨別使用者身分**。

它就像是：

## **一張「數位簽名通行證」**

---

# **2. 你寫的程式碼在做什麼？**

```ts
const token = Auth.generateJWT({
  email: newUser.email,
  userId: newUser.id,
});
```

這行就是：

### **把「使用者資訊」包成一張加密通行證！**

---

# **3. JWT 運作流程（超簡單 4 步驟）**

## **STEP 1：後端產生 JWT（你現在做的）**

你給它資料：

```ts
{
  email: "test@test.com",
  userId: "67890abcdef1234"
}
```

然後用 **密鑰（JWT_KEY）簽名**

```ts
jwt.sign(payload, JWT_KEY);
```

得到一長串亂碼：

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.
eyJlbWFpbCI6InRlc3RAdGVzdC5jb20iLCJ1c2VySWQiOiIxMjM0NTY3ODkwIn0.
abcdefghijklmnopqrstuvwxyz1234567890
```

這就是 **JWT**

---

## **STEP 2：把 JWT 傳給前端**

你會這樣回傳：

```ts
res.cookie("token", token);
// OR
res.send({ token });
```

---

## **STEP 3：前端每次請求都帶上 JWT**

前端呼叫 API 時會自動帶上：

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## **STEP 4：後端驗證 JWT（確認你是誰）**

```ts
jwt.verify(token, JWT_KEY);
```

後端會得到：

```ts
{
  email: "test@test.com",
  userId: "67890abcdef1234"
}
```

→ **知道你是誰 → 允許你進入**

---

# **4. JWT 結構（超簡單）**

JWT 永遠由 3 部分組成：

1. **Header**（演算法）
2. **Payload**（你的資料：userId、email）
3. **Signature**（簽名，防止被改）

格式：

```
aaaaa.bbbbb.ccccc
```

---

# **5. 重點：JWT 為什麼安全？**

因為它有 **數位簽名**
只有**後端有 JWT_KEY**
任何人改過 JWT → 驗證失敗 → 拒絕存取

---

# **6. 你現在的程式碼總結**

```ts
// 產生 JWT
const token = Auth.generateJWT({
  email: newUser.email,
  userId: newUser.id,
});
```

這行程式碼：

### \*\*把 userId + email 加密成一張通行證

以後只要看到這張通行證
就知道是哪個使用者！\*\*

---

# **超白話總結**

- JWT = **加密的身分證**
- `jwt.sign()` = **製作身分證**
- `jwt.verify()` = **查驗身分證**
- 只要金鑰不外流，**永遠無法偽造**

7. back to signup, add the req.session, assign a cookie to the user

```ts
import { Router, Request, Response, NextFunction } from "express";
import User from "../../models/user";
const router = Router();
import { BadRequestError } from "../../common";
import Auth from "../../common/services/auth";

router.post(
  "/signup",
  async (req: Request, res: Response, next: NextFunction) => {
    const { email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) throw new BadRequestError("Email already in use");
    // this is for backend
    const newUser = User.build({ email, password });
    await newUser.save();
    // gen JWT for frontend session
    const jwt = Auth.generateJWT({ email, userId: newUser.id });
    // register jwt in session, ready to pass to frontend
    req.session = { jwt };
    // send the user doc
    res.status(201).send(newUser);
  },
);

export { router as signupRouter };
```

8. back to services->auth.ts add crypto

```ts
import jwt from "jsonwebtoken";
import { JwtPayload, JWT_KEY } from "../constants";
import { scrypt, randomBytes } from "crypto";
import { promisify } from "util";
const scryptAsync = promisify(scrypt);
export class Auth {
  static generateJWT(payload: JwtPayload) {
    return jwt.sign(payload, JWT_KEY);
  }
  static async pwdToHash(password: string) {
    const salt = randomBytes(8).toString("hex");
    const buf = (await scryptAsync(password, salt, 64)) as Buffer;

    return `${buf.toString("hex")}:${salt}`;
  }
}

export default Auth;
```

## **`promisify` = 把「舊式回呼函式」變成「可以用 async/await 的 Promise 函式」**

它是 `util` 內建模組，**專門用來改造舊的 Node.js 函式**。

---

# **2. 為什麼你需要它？**

因為 Node.js 裡的 **`crypto` 加密函數（如 `scrypt`）是「舊式 callback 寫法」**，
**不能直接用 `await`**！

### 舊式寫法（不能用 await，很醜、很亂）

```ts
scrypt(password, salt, 64, (err, buf) => {
  // 巢狀 callback，很難寫
});
```

### 你想要的是乾淨的 `async/await`

```ts
const buf = await scryptAsync(password, salt, 64);
```

→ **`promisify` 就是幫你做這件轉換！**

---

# **3. 程式碼對照一看就懂**

### 原本的 `scrypt`（callback 版）

```ts
scrypt(
  "mypassword",
  "salt",
  64,
  (err, result) => {  // 回呼函式
    if (err) ...
  }
);
```

### 用 `promisify` 改造後

```ts
const scryptAsync = promisify(scrypt);
```

現在它變成 **Promise 函式**，
你就可以 **優雅地使用 `await`**：

```ts
const buf = await scryptAsync(password, salt, 64);
```

---

# **4. 為什麼你的密碼雜湊程式需要它？**

因為：

- `scrypt` 是**非同步**的
- 但它是**舊式 callback**
- 你想在 `async` 函式裡用 `await`
- 所以必須用 `promisify` 包裝

---

# **5. 超白話比喻**

- `callback` 舊寫法 = **傳統相機（拍完要等沖洗）**
- `promise/await` = **手機相機（拍完馬上看）**
- **`promisify` = 轉接器**，讓舊相機可以當手機用

9. update user.ts model include the pre function

```ts
import mongoose from "mongoose";
import { Auth } from "../common/services/auth";
interface UserAttrs {
  email: string;
  password: string;
}

export interface UserDoc extends mongoose.Document {
  id: string;
  email: string;
  password: string;
  cars: mongoose.Types.ObjectId[];
  sales: mongoose.Types.ObjectId[];
}

interface UserModel extends mongoose.Model<UserDoc> {
  build(attrs: UserAttrs): UserDoc;
}
const userSchema = new mongoose.Schema<UserDoc>(
  {
    email: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    cars: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Car",
      },
    ],
    sales: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Sale",
      },
    ],
  },
  {
    toJSON: {
      transform(doc, ret: any) {
        ret.id = ret._id;
        delete ret._id;
        delete ret.password;
      },
    },
  },
);

userSchema.pre("save", async function () {
  if (this.isModified("password")) {
    const hashed = await Auth.pwdToHash(this.get("password"));
    this.set("password", hashed);
  }
});
userSchema.statics.build = (attrs: UserAttrs) => {
  return new User(attrs);
};

const User = mongoose.model<UserDoc, UserModel>("User", userSchema);
export default User;
```

# step 5 : signin router

1. create routes folder->auth->signin.ts
2. update Auth.ts for a another static method

```ts
import jwt from "jsonwebtoken";
import { JwtPayload, JWT_KEY } from "../constants";
import { scrypt, randomBytes } from "crypto";
import { promisify } from "util";
const scryptAsync = promisify(scrypt);
export class Auth {
  static generateJWT(payload: JwtPayload) {
    return jwt.sign(payload, JWT_KEY);
  }
  static async pwdToHash(password: string) {
    const salt = randomBytes(8).toString("hex");
    const buf = (await scryptAsync(password, salt, 64)) as Buffer;

    return `${buf.toString("hex")}:${salt}`;
  }

  static async pwdCompare(storedPassword: string, suppliedPassword: string) {
    const [hashedPassword, salt] = storedPassword.split(":");
    const buf = (await scryptAsync(suppliedPassword, salt, 64)) as Buffer;
    return buf.toString("hex") === hashedPassword;
  }
}

export default Auth;
```

3. update signin router, overall is similar to signup

```ts
import { Router, Request, Response, NextFunction } from "express";
import User from "../../models/user";
import { BadRequestError, Auth } from "../../common";

const router = Router();
router.post(
  "/signin",
  async (req: Request, res: Response, next: NextFunction) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) throw new BadRequestError("Invalid credentials");
    const isEqual = await Auth.pwdCompare(user.password, password);
    if (!isEqual) throw new BadRequestError("Invalid credentials");
    // gen JWT for frontend session
    const jwt = Auth.generateJWT({ email, userId: user.id });
    // register jwt in session
    req.session = { jwt };
    // send the user doc
    return res.status(200).send(user);
  },
);

export { router as signinRouter };
```

# step 6 : signout router

1. create routes folder->auth->signout.ts

```ts
import { Router, Request, Response } from "express";

const router = Router();

router.get("/signout", async (req: Request, res: Response) => {
  req.session = null;
  res.send({});
});

export { router as signoutRouter };
```

# step 7 : middleware current-user

# 超精準解說：**為什麼一定要做 `current-user` 中間件？到底有什麼用？**

你現在的架構裡，一定有一個 **`current-user.ts` middleware**，長得像這樣：

```typescript
import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { JwtPayload } from "../constants";

// 中間件：自動把「當前使用者」放到 req.user
const currentUser = (req: Request, res: Response, next: NextFunction) => {
  if (!req.session?.jwt) return next();

  try {
    const payload = jwt.verify(
      req.session.jwt,
      process.env.JWT_KEY!,
    ) as JwtPayload;
    req.user = payload; // 把 userId, email 掛在 req.user
  } catch (err) {}

  next();
};

export default currentUser;
```

你一定在想：
**我已經有 JWT 了，為什麼還要多一層中間件？**

我告訴你 **4 個最核心、最真實、工程師必備的理由**。

---

# 1. **讓「所有路由」都能「立刻拿到當前使用者」，不用重複寫程式碼**

## 沒有 current-user 中間件的狀況

你**每一個需要驗證身分的路由**，都要寫：

```typescript
// 每條 route 都要重複寫這堆
const payload = jwt.verify(req.session.jwt, JWT_KEY);
const userId = payload.userId;
const email = payload.email;
```

超級麻煩、重複、難維護。

## 有了 current-user 中間件

你**任何路由**只要這樣寫：

```typescript
console.log(req.user);
// { userId: 'xxx', email: 'test@test.com' }
```

**不用重複解 JWT、不用重複驗證。**

---

# 2. **統一管理「誰有登入」，邏輯集中、好維護**

所有「取得使用者」的邏輯都放在 **一個文件**：

```
middlewares/current-user.ts
```

未來你要改：

- JWT 驗證方式
- 錯誤處理
- 額外檢查邏輯

**只改這一個檔案，全部路由自動更新。**

這就是 **中間件的核心價值：共用邏輯**。

---

# 3. **讓後續的「驗證中間件」可以正常運作**

你一定還有其他中間件，例如：

- `require-auth`（必須登入才能訪問）
- `is-admin`（判斷是否管理員）

這些中間件 **依賴 req.user**
而 `req.user` 是 **current-user 中間件給的**。

範例：

```typescript
const requireAuth = (req, res, next) => {
  if (!req.user) throw new NotAuthorizedError();
  next();
};
```

## 流程：

`current-user` → 設定 `req.user`
↓
`requireAuth` → 檢查 `req.user` 是否存在

**沒有 current-user，requireAuth 無法運作！**

---

# 4. **讓程式碼更乾淨、更易讀、更專業**

有了 current-user，你的路由長這樣：

```typescript
router.get("/orders", currentUser, (req, res) => {
  // 直接用 req.user
  const userId = req.user.userId;
  res.send({ userId });
});
```

1. inside common->middleware->current-user.ts
2. services->auth.ts, update another static method

```ts
import jwt from "jsonwebtoken";
import { JwtPayload, JWT_KEY } from "../constants";
import { scrypt, randomBytes } from "crypto";
import { promisify } from "util";
const scryptAsync = promisify(scrypt);
export class Auth {
  static generateJWT(payload: JwtPayload) {
    return jwt.sign(payload, JWT_KEY);
  }
  static async pwdToHash(password: string) {
    const salt = randomBytes(8).toString("hex");
    const buf = (await scryptAsync(password, salt, 64)) as Buffer;

    return `${buf.toString("hex")}:${salt}`;
  }

  static async pwdCompare(storedPassword: string, suppliedPassword: string) {
    const [hashedPassword, salt] = storedPassword.split(":");
    const buf = (await scryptAsync(suppliedPassword, salt, 64)) as Buffer;
    return buf.toString("hex") === hashedPassword;
  }

  static verifyJWT(token: string) {
    return jwt.verify(token, JWT_KEY) as JwtPayload;
  }
}

export default Auth;
```

3. then update current-user middleware

```ts
import { Request, Response, NextFunction } from "express";
import { Auth } from "../services/auth";
import { JwtPayload } from "../constants";

declare global {
  namespace Express {
    interface Request {
      currentUser?: JwtPayload;
    }
  }
}
const currentUser = (req: Request, res: Response, next: NextFunction) => {
  if (!req.session?.jwt) {
    return next();
  }

  try {
    const payload = Auth.verifyJWT(req.session?.jwt);
    req.currentUser = payload; // we add a property to req then we need to tell typescript how to handle it
  } catch (err) {
    return next(err);
  }
  next();
};

export default currentUser;
```

# **超清楚解釋：`declare global` 到底是什麼？為什麼要寫？**

這是 **TypeScript 最核心、最實用的功能**，專門用來**擴充既有套件的型別**。

---

# 1. 先講重點：**你為什麼要寫這段？**

因為你在 middleware 裡做了這件事：

```ts
req.currentUser = payload;
```

但 **Express 原本的 `Request` 型別裡，並沒有 `currentUser` 這個屬性**！

所以 TypeScript 會報錯：

### **類型 'Request' 不存在屬性 'currentUser'**

這段 `declare` 的作用就是：

## \*\*告訴 TypeScript：

「我幫 Express 的 Request 擴充一個新屬性 currentUser 喔！」\*\*

---

# 2. 逐行解釋

```ts
// 告訴 TypeScript：我要「擴充全域型別」
declare global {
  // 進入 Express 的命名空間
  namespace Express {
    // 擴充原本的 Request 介面
    interface Request {
      // 增加一個選用屬性 currentUser，型別是 JwtPayload
      currentUser?: JwtPayload;
    }
  }
}
```

---

# 3. 超白話比喻

- **Express 原本的 Request** = 一張**標準表格**
- 表格裡只有：`req.body`, `req.params`, `req.query`...
- 但**沒有 `currentUser`** 這一欄

你寫的 `declare global` 就是：

## **幫這張標準表格「手動加一欄 currentUser」**

這樣 TypeScript 才不會報紅線！

---

# 4. 沒有這段會怎樣？

你會在 middleware 裡看到**紅色錯誤**：

```ts
req.currentUser = payload;
// ❌ 錯誤：Request 不存在 currentUser
```

加了這段之後：

```ts
req.currentUser = payload;
// ✅ 正常！TypeScript 知道你有擴充
```

---

# 5. 這叫什麼技術？

這叫 **TypeScript 型別擴充（Module Augmentation）**

專門用來：

- 擴充套件原本沒有的屬性
- 讓自訂屬性不會報錯
- 讓 IDE 可以**自動補全**

# 1. **先講結論：這段 declare 完全「不會產生任何 JS 程式碼」**

```ts
declare global {
  namespace Express {
    interface Request {
      currentUser?: JwtPayload;
    }
  }
}
```

### 這段程式 **編譯後會完全消失！**

它**不會執行**、**不會創建屬性**、**不會改變 JS 行為**。

---

# 2. **那它到底是幹嘛的？**

## **它只是「給 TypeScript 看的說明書」！**

- 給 **IDE 看**
- 給 **TypeScript 檢查工具看**
- **完全不影響執行**

### 它的作用只有 2 個：

1. **不要報錯**
2. **提供自動補全**

---

# 3. **那 JS 執行時，`currentUser` 是哪裡來的？**

## **是你在 middleware 裡「手動掛上去」的！**

```ts
const currentUserMiddleware = (req, res, next) => {
  try {
    const payload = jwt.verify(token, JWT_KEY);
    // 👇 這裡才是「真正創建屬性」的地方！
    req.currentUser = payload;
  } catch {}
  next();
};
```

### 真實流程：

1. **Middleware 執行** → 幫 `req` 動態加上 `currentUser`
2. **TypeScript 不知道** → 所以你用 `declare` 告訴它
3. **JS 正常執行** → 因為 JS 允許隨便加屬性

---

# 4. **超白話比喻（最容易懂）**

## `declare global` = **貼標籤**

## `req.currentUser = ...` = **真正放東西**

---

### 比喻：

- `req` = 一個袋子
- **JS 世界**：你可以隨便丟東西進去
- **TS 世界**：它不知道袋子裡有什麼，會亂報錯

你寫：

```ts
declare global {
  interface Request {
    currentUser?: User;
  }
}
```

## 這等於是：

### **幫袋子貼一張標籤說：「這裡可能會有 currentUser」**

### 但**標籤不會幫你把東西放進去**！

### 真正把東西放進去的是：

```ts
req.currentUser = payload;
```

---

# 5. **為什麼 JS 不會壞掉？**

因為 **JavaScript 是動態語言**：

```js
// JS 允許你這樣做
const req = {};
req.currentUser = { id: "123" }; // 完全合法
```

### TypeScript 只是「嚴格版的 JS」

- 它會檢查
- 它會提醒
- 但**編譯後就是普通 JS**

---

# 6. **最終總結（超級重點）**

## **declare 區塊 = 型別聲明（只給TS看，不會產生任何JS程式）**

## **middleware = 真正執行、動態添加屬性（真正運作的地方）**

---

### 兩者關係：

- **TypeScript 用 declare 知道屬性存在**
- **JavaScript 用 middleware 真正創建屬性**
- **兩者配合，才不會報錯、又能正常執行**

```ts
import { Router, Request, Response } from "express";
import { currentUser } from "../../common";

const router = Router();

router.get(
  "/current-user",
  currentUser,
  async (req: Request, res: Response) => {
    res.status(200).send({ currentUser: req.currentUser || null });
  },
);

export { router as currentUserRouter }; // we need to change the fuction name to currentUserRouter to avoid confusion especially for the currentUser middleware
```

# step 8 : error-handler middleware

1. middleware folder->error-handler.ts

```ts
import { Request, Response, NextFunction } from "express";
import { CustomError } from "../errors/custom-error";

export const ErrorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (err instanceof CustomError) {
    return res.status(err.statusCode).send({ errors: err.serializeErrors() });
  }

  console.error(err);
  res.status(400).send({
    errors: [{ message: "Something went wrong" }],
  });
};
```

# **超級精準解釋：為什麼一定要留「非自訂錯誤」的處理區塊？**

你問到**後端錯誤處理最關鍵、最安全**的設計點！
我用最簡單、最真實的方式告訴你**為什麼不能刪掉這段**：

```ts
// 這一段就是「非自訂錯誤」處理
console.error(err);
res.status(400).send({
  errors: [{ message: "Something went wrong" }],
});
```

---

# 1. **因為後端永遠會出現「意料之外的錯誤」！**

你雖然建立了 `BadRequestError`, `NotFoundError`...
但**永遠無法預測所有錯誤**，例如：

- 資料庫突然斷線 → `DatabaseError`
- 程式寫錯變數 → `ReferenceError`
- 網路異常
- 第三方套件爆炸
- 邏輯錯誤
- 記憶體不足

這些錯誤**都不是你的 CustomError**
如果沒有這段，你的伺服器會直接 **crash 當機！**

---

# 2. **如果沒有這段，遇到未知錯誤會怎樣？**

Express 會直接回傳：

```
500 Internal Server Error
HTML 錯誤頁面（超醜、超不專業）
```

甚至**整個 API 凍結**

但你有了這段：

```ts
res.status(400).send({
  errors: [{ message: "Something went wrong" }],
});
```

前端永遠收到**乾淨的 JSON 格式**
伺服器**不會當機**

---

# 3. **安全最重要：絕對不能洩露後端程式碼**

如果是**未知錯誤**，例如：

```
ReferenceError: xxx is not defined
```

裡面會有：

- 你的檔案路徑
- 程式碼行數
- 內部邏輯

**絕對不能傳給前端！**

所以你統一回傳：

### `Something went wrong`

前端只知道「出錯了」
**完全不會洩露後端機密**

---

# 4. **console.error(err) 是給「後端工程師看的」**

```ts
console.error(err);
```

這行是**讓你在伺服器終端機看到錯誤**
你才能修 bug

但前端**完全看不到**

---

# 5. **整個錯誤處理流程圖（一看就懂）**

```
程式拋出錯誤
        ↓
進入 ErrorHandler
        ↓
是 CustomError？
   ↙️    ↘️
是        否
 ↓        ↓
回傳正確   回傳標準
狀態與訊息   錯誤訊息（不洩露資訊）
```

---

# 🎯 **超白話總結（3 句話）**

1. **這段是「保險」**，處理**所有你沒預料到的錯誤**
2. **避免伺服器當機**
3. **避免後端程式碼、路徑洩露給前端**

4. add the error handler middleware into main.ts

```ts
import * as dotenv from "dotenv";
dotenv.config();
import express from "express";
import { json, urlencoded } from "body-parser";
import mongoose from "mongoose";
import cookieSession from "cookie-session";
import { ErrorHandler } from "./common/middleware/error-handler";
const app = express();
app.set("trust proxy", true);
app.use(urlencoded({ extended: true }));
app.use(json());
app.use(
  cookieSession({
    signed: false,
    secure: false, // https or http
  }),
);
app.use(ErrorHandler);
const start = async () => {
  if (!process.env.MONGO_URI)
    throw new Error("MONGO_URI is not defined in the environment variables");
  try {
    await mongoose.connect(process.env.MONGO_URI!);
    console.log("mongodb is connected");
  } catch (err) {
    console.error("Failed to connect to MongoDB", err);
  }

  app.listen(3000, () => console.log("server is up and running on port 3000"));
};

start();
```

# **超級清楚解釋：為什麼 ErrorHandler 一定要放在「最後一個」中間件？**

這是 **Express 核心原理**，你一聽就懂！

# 1. **Express 中間件是「依序執行」的**

Express 會**由上到下**執行中間件：

1. 請求進來
2. `cookieSession`
3. `json()`
4. `currentUser`
5. **路由處理**
6. **❌ 出錯了！**
7. **↓ 往下找，直到找到錯誤處理中間件 ↓**
8. **ErrorHandler（最後一個）**

## 重點：

### **錯誤會一直「往下跳」，直到遇到錯誤處理中間件為止！**

---

# 2. **如果 ErrorHandler 放在中間，會怎樣？**

假設你這樣放：

```ts
app.use(ErrorHandler); // ❌ 放前面
app.use(cookieSession);
app.use(currentUser);
app.use(router);
```

結果：

### **錯誤還沒發生，就先執行錯誤處理了！**

完全亂掉。

---

# 3. **為什麼一定要「最後」？**

因為：

## \*\*所有程式都跑完了，都處理完了

如果「中途任何地方出錯」
錯誤會一直冒泡到最後
最後才由 ErrorHandler 接住！\*\*

這就像：

### **所有路都走到底了，最後才是急救站**

### **前面出事，一路跑到最後急救站處理**

---

# 4. **Express 錯誤處理規則（官方規定）**

Express 規定：

### **錯誤處理中間件必須是「最後一個」註冊的中間件**

### **而且必須有 4 個參數：(err, req, res, next)**

如果你不放在最後：

- 錯誤**找不到**處理程式
- 伺服器直接 **500 當機**
- 前端收到**預設錯誤頁面**

---

# 5. **超白話比喻**

- 前面的中間件 = **工廠組裝線**
- 路由 = **最終加工**
- **ErrorHandler = 垃圾桶 + 急救站**

## 流程：

產品一路組裝
→ 壞掉了
→ **一路丟到最後的垃圾桶**
→ ErrorHandler 處理

3. add all the index.ts to keep all the auth files in one place

```ts
export * from "./auth/signin";
export * from "./auth/signup";
export * from "./auth/signout";
export * from "./auth/current-user";
```

4. then add routers between currentuser and errorhandler

```ts
import * as dotenv from "dotenv";
dotenv.config();
import express from "express";
import { json, urlencoded } from "body-parser";
import mongoose from "mongoose";
import cookieSession from "cookie-session";
import { ErrorHandler } from "./common/middleware/error-handler";
import { currentUser } from "./common";
import {
  signinRouter,
  signupRouter,
  signoutRouter,
  currentUserRouter,
} from "./routes";
const app = express();
app.set("trust proxy", true);
app.use(urlencoded({ extended: true }));
app.use(json());
app.use(
  cookieSession({
    signed: false,
    secure: false, // https or http
  }),
);
// middleware
app.use(currentUser);
// routes
app.use(signinRouter);
app.use(signupRouter);
app.use(signoutRouter);
app.use(currentUserRouter);
app.use(ErrorHandler);
const start = async () => {
  if (!process.env.MONGO_URI)
    throw new Error("MONGO_URI is not defined in the environment variables");
  try {
    await mongoose.connect(process.env.MONGO_URI!);
    console.log("mongodb is connected");
  } catch (err) {
    console.error("Failed to connect to MongoDB", err);
  }

  app.listen(3000, () => console.log("server is up and running on port 3000"));
};

start();
```

# step 9 : car route

1. create routes->car->new.ts to create a new car function, becuase there are images need to upload, we need to prepare some of the middlewares
2. `npm install multer @types/multer`
3. create middlewares->upload.ts

# **1. What is Express Middleware?**

Middleware = **a function that runs BEFORE your route handler**.

It can:

- Modify `req` / `res`
- Validate data
- Process files
- Block bad requests
- **Prepare data for your route**

---

# **2. Why Multer MUST be Middleware**

### Because:

**Your route handler CANNOT read uploaded files directly!**

HTTP file uploads come in a special format called
`multipart/form-data`

Express **cannot read this natively** — it needs **multer** to process it first.

## The flow:

1. Browser sends request with images
2. **multer middleware runs FIRST**
   → processes files
   → saves them to disk
   → attaches `req.files` to the request
3. **Then your route runs**
   → you can safely use `req.files`
   → no errors, no messy code

---

# **3. Why Your Design Is Perfect**

You did:

```ts
// middleware file
const upload = multer({ storage }).array("images");
export { upload as uploadImages };
```

Then in route:

```ts
router.post(
  "/cars/new",
  uploadImages, // <-- middleware runs FIRST
  async (req, res) => {
    // NOW req.files EXISTS and is SAFE to use
  },
);
```

### This is called **Separation of Concerns**

- **Middleware**: handles file upload logic
- **Route**: handles business logic (save car, DB, etc.)

---

# **4. If You DID NOT Use Middleware…**

Your code would:

- ❌ **crash immediately**
- ❌ `req.files` = `undefined`
- ❌ You can’t read uploaded files
- ❌ Code becomes messy

---

# **5. Real-World Analogy**

### uploadImages middleware = **Airport Security Check**

### Route handler = **Boarding the Plane**

1. You go through security **first** (middleware)
2. Then you board the plane (route)

You can’t board before security — just like you can’t use `req.files` before multer.

```ts
import multer from "multer";
import { uploadDir } from "../constants";
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, file.fieldname + "-" + Date.now() + Math.random());
  },
});
const upload = multer({ storage: storage }).array("image");
export { upload as uploadImages };
```

# 這段程式的用途

## **讓你的 Express 後端可以接收「前端上傳的多張圖片」**

- 接收圖片
- 存在伺服器資料夾
- 自動改名避免重複
- 一次可以上傳**多張圖片**

---

# 逐行解釋

## 1. 引入 multer

```ts
import multer from "multer";
```

- `multer` 是 **Express 專門處理檔案上傳**的套件
- 專門處理 `multipart/form-data`（前端上傳檔案的格式）

## 2. 設定儲存方式 diskStorage

```ts
const storage = multer.diskStorage({
```

- `diskStorage` = **存在伺服器硬碟上**
- 你可以自訂：
  - 存在哪裡
  - 檔名怎麼取

---

## 3. destination：圖片存在哪？

```ts
destination: (req, file, cb) => {
  cb(null, uploadDir);
},
```

- 所有圖片都存在 **uploads/** 資料夾
- `cb` = callback（告訴 multer 存在哪）

---

## 4. filename：自動產生不重複的檔名

# **Super Clear Answer: Why we use `file.fieldname` in the filename?**

```ts
filename: (req, file, cb) => {
  cb(null, file.fieldname + "-" + Date.now() + Math.random());
};
```

# **1. What is `file.fieldname`?**

It’s the **name attribute from the frontend form input** that uploaded the file.

Example frontend code:

```html
<input type="file" name="image" multiple />
```

Here:

### **name="image"**

→ This becomes **`file.fieldname = "image"`** in multer.

---

# **2. Why do we put it in the filename?**

### **To know WHERE the file came from / WHAT the file is for!**

When you save files like:

```
image-1743512345678-0.123456
profile-1743512349876-0.789012
document-1743512355432-0.111222
```

You can **immediately see**:

- `image-...` → car image
- `profile-...` → user profile picture
- `document-...` → PDF document

### It’s for **organization & debugging**.

---

# **3. Real reason in YOUR code**

You set:

```ts
.array("image");
```

So your fieldname is **`image`**.

Your filename becomes:

```
image-1743512345678-0.123456
```

This tells you:

### **This file was uploaded from the <input name="image"> field.**

Super clear when you look at uploads folder.

---

# **4. Is it required?**

No — **it’s just a best practice.**

You can also use:

```ts
Date.now() + "-" + file.originalname;
```

But using `fieldname` helps you:

- Identify file purpose
- Avoid conflicts
- Organize better

---

# Your filename logic is **safe & clean**

```ts
file.fieldname + "-" + Date.now() + Math.random();
```

This guarantees **100% no duplicate filenames**.

## 5. 設定一次上傳多張圖片

```ts
const upload = multer({ storage: storage }).array("image");
```

### `.array("images")` 意思：

- 接收 **多個檔案**
- 前端 formData 的 key 必須叫 **image**
- 前端上傳幾張都可以

# 如何使用？（路由範例）

```ts
router.post("/upload", upload, (req, res) => {
  // req.files 就是上傳的圖片
  res.send("上傳成功");
});
```

4. routes->car->new.ts, TS will check mismatch of the model strucutre within interfaces, we need to update the interfaces for car, image

```ts
import { NextFunction, Response, Request, Router } from "express";
import User from "../../models/user";
import { BadRequestError, NotAuthorizedError, uploadDir } from "../../common";

import fs from "fs";
import path from "path";
import Image from "../../models/image";
import Car from "../../models/car";

const router = Router();

router.post(
  "/car/new",
  async (req: Request, res: Response, next: NextFunction) => {
    // req.files: extract all files
    // create an images
    // create a new car and add the images to the car doc
    // save the car doc
    // return the car doc to the client
    const { make, purchasePrice, purchaseDate } = req.body;
    const user = await User.findById(req.currentUser?.userId);
    if (!user) throw new NotAuthorizedError();
    if (!req.files) throw new BadRequestError("Images are required");
    let files: Array<any>;
    if (typeof req.files === "object") {
      files = Object.values(req.files).flat();
    } else {
      files = [...req.files];
    }
    const imagesData = files.map((file) => {
      return {
        name: make,
        img: {
          data: fs.readFileSync(path.join(uploadDir + file.filename)),
          contentType: file.mimetype,
        },
      };
    });
    const images = await Image.create(imagesData);
    files.forEach((file) => fs.unlink(file.path, (err) => next(err)));
    const car = Car.build({
      make,
      purchasePrice,
      purchaseDate,
      pictures: images,
    });
    await car.save();
    return res.status(201).send(car);
  },
);
export { router as newCarRouter };
```

This is a **POST API endpoint to create a new car with uploaded images** stored in MongoDB.

---

## Full Code Breakdown

### 1. Imports

```typescript
import { NextFunction, Response, Request, Router } from "express";
import User from "../../models/user";
import { BadRequestError, NotAuthorizedError, uploadDir } from "../../common";
import fs from "fs";
import path from "path";
import Image from "../../models/image";
import Car from "../../models/car";
```

- `express` types for TypeScript safety
- `User` model → to check logged-in user
- Custom errors → for consistent error responses
- `fs` → to **read image files** and **delete them**
- `path` → to handle file paths safely
- `Image` model → stores image binary data in MongoDB
- `Car` model → stores car information

---

### 2. Initialize Router

```typescript
const router = Router();
```

Creates an Express router to define the API route.

---

### 3. Define POST Endpoint

```typescript
router.post(
  "/car/new",
  async (req: Request, res: Response, next: NextFunction) => {
```

- `POST /car/new`
- `async` because we use `await` for database operations
- `req` = request (data from client)
- `res` = response (send back to client)
- `next` = for error handling

---

### 4. Extract form data

```typescript
const { make, purchasePrice, purchaseDate } = req.body;
```

Gets car details sent from frontend.

---

### 5. Validate logged-in user

```typescript
const user = await User.findById(req.currentUser?.userId);
if (!user) throw new NotAuthorizedError();
```

- Gets user ID from JWT (set by `currentUser` middleware)
- If no user → **401 Not Authorized**

---

### 6. Check if images were uploaded

```typescript
if (!req.files) throw new BadRequestError("Images are required");
```

- `req.files` comes from **multer middleware**
- If no files → send error

---

### 7. Normalize files array

```typescript
let files: Array<any>;
if (typeof req.files === "object") {
  files = Object.values(req.files).flat();
} else {
  files = [...req.files];
}
```

# 1. **Multer returns `req.files` in 2 DIFFERENT SHAPES**

This is the core problem:

### **Case A: You use `.array('image')`**

`req.files` = **ARRAY**

```js
[file1, file2, file3];
```

### **Case B: You use `.fields()` or `.any()`**

`req.files` = **OBJECT**

```js
{
  image: [file1, file2],
  document: [file3]
}
```

# 2. **Your code is a "SAFETY WRAPPER" to handle BOTH cases**

You wrote:

```ts
if (typeof req.files === "object") {
  files = Object.values(req.files).flat();
} else {
  files = [...req.files];
}
```

### What this does:

- If `req.files` is an **object** → turn it into a flat array
- If `req.files` is an **array** → keep it as array

**Result: you always get a clean array `[file1, file2, ...]`**

---

# 3. **In YOUR setup — you CAN just use array directly**

Because **you’re using `.array('image')`** in your upload middleware:

```ts
// multer setup
const upload = multer({ storage }).array("image");
```

### This means:

`req.files` is **ALWAYS AN ARRAY**

So you **don’t need the if/else object check** at all.

---

# 4. **Cleaned-Up Safe Version (For Your Code)**

Since you use `.array("image")`, you can **simplify to this**:

```ts
// Safe cast because you use .array('image')
const files = req.files as Express.Multer.File[];
```

You can **delete all of this**:

```ts
let files: Array<any>;
if (typeof req.files === "object") {
  files = Object.values(req.files).flat();
} else {
  files = [...req.files];
}
```

### 8. Prepare images to save in MongoDB

```typescript
const imagesData = files.map((file) => {
  return {
    name: make,
    img: {
      data: fs.readFileSync(path.join(uploadDir + file.filename)),
      contentType: file.mimetype,
    },
  };
});
```

- Loops through each uploaded image
- `fs.readFileSync` → **reads image from disk as Buffer (binary)**
- Stores:
  - `name` → car make
  - `data` → binary image
  - `contentType` → image type (png/jpg)

---

### 9. Save ALL images to MongoDB

```typescript
const images = await Image.create(imagesData);
```

- Saves an array of images at once
- Returns the saved image documents (with `_id`)

---

### 10. Delete images from server (clean up)

```typescript
files.forEach((file) => fs.unlink(file.path, (err) => next(err)));
```

- Images are **already saved in DB**
- So delete them from the server’s `uploads/` folder
- `fs.unlink` = delete file

---

### 11. Create new car document

```typescript
const car = Car.build({
  make,
  purchasePrice,
  purchaseDate,
  pictures: images,
});
```

- Uses Mongoose `build` method
- Attaches the **image documents** to the car
- `pictures: images` stores full image objects

---

### 12. Save car to database

```typescript
await car.save();
```

---

### 13. Send response to client

```typescript
return res.status(201).send(car);
```

- `201` = resource created
- Returns the full car + images

---

### 14. Export router

```typescript
export { router as newCarRouter };
```

你说得完全正确：MongoDB 可以直接存图片二进制（`BinData`），但有**严格的大小上限**。结合你的代码，我把原理、限制、方案一次性讲透。

---

## 一、直接存二进制：最大 16 MB（硬限制）

MongoDB 单个 **BSON 文档**的最大尺寸是：

> **16 MB = 16,777,216 字节**

这是 MongoDB 官方**硬编码限制**，无法修改。

### 为什么是 16 MB？

- 防止单个文档占满内存 / 带宽
- 保证查询、传输、索引效率
- 超过就直接报错：`DocumentTooLarge`

### 对你代码的影响

你现在是：

```ts
// 把整张图片读成 Buffer，存在 Image 文档的 img.data 里
img: {
  data: fs.readFileSync(uploadDir + file.filename),
  contentType: file.mimetype
}
const images = await Image.create(imagesData);
```

- **每张图片**对应一个 `Image` 文档
- 所以：**单张图片 ≤ 16 MB 才能这样存**
- 实际建议：**≤ 2–5 MB** 更稳妥（还要算上其他字段）

---

## 二、超过 16 MB 怎么办？→ **GridFS**

MongoDB 内置 **GridFS** 规范，专门存 >16 MB 的文件。

### GridFS 原理（极简）

- 把大文件**切成小块**（默认 **255 KB / 块**）
- 存在两个集合：
  - `fs.files`：文件元数据（文件名、大小、类型）
  - `fs.chunks`：二进制块（`files_id` 关联文件 + 顺序号 `n`）
- 读取时驱动自动拼接，对你透明

### 适用场景

- 单图 > 16 MB
- 视频、音频、大文件
- 要**流式读取**、不想全加载到内存

---

## 三、你的场景：怎么选？

### 方案 A：直接存（你现在用的）

- 优点：简单、查询快、和 `Car` 关联方便
- 限制：**单图 < 16 MB**（实际建议 < 5 MB）
- 适合：产品图、头像、小缩略图

### 方案 B：GridFS

- 优点：无大小上限、支持流式
- 缺点：关联稍复杂、读写略慢
- 适合：高清大图、车照片、视频

---

## 四、对你代码的实际建议

### 1. 限制上传大小（前端 + 后端）

- 前端：限制上传 ≤ 5 MB
- 后端 multer 加限制：

```ts
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
}).array("image");
```

### 2. 要不要改 GridFS？

- 如果你只存**普通汽车照片**（手机/相机图一般 1–5 MB）：
  → **保持现在直接存就很好**
- 如果你要存**高清原图、RAW、大图**：
  → 再改成 GridFS

### 3. 你现在代码的问题（重要）

```ts
// 你现在：把所有图片存在 Image 文档，再存在 Car.pictures
const car = Car.build({ make, ..., pictures: images });
```

- 如果一次传 **5 张 × 3 MB = 15 MB** 没问题
- 如果 **5 张 × 4 MB = 20 MB** → **Car 文档会超 16 MB**！

**更安全结构：**

- `Car` 只存 **图片 ID 数组**（不嵌完整文档）
- 读的时候再 populate

```ts
// Car 模型
{
  make: String,
  pictures: [{ type: ObjectId, ref: "Image" }]
}
```

这样 `Car` 文档永远很小，**不会超 16 MB**。

5. update car model ts

```ts
import mongoose from "mongoose";
import { CarState } from "../common/types/car-state";
import { ImageDoc } from "./image";
import { RepairDoc } from "./repair";
import { SaleDoc } from "./sale";
interface CarAttrs {
  make: string;
  purchasePrice: number;
  purchaseDate: string;
  state?: CarState;
  pictures: Array<ImageDoc>;
  repairs?: Array<RepairDoc>;
  sales?: Array<SaleDoc>;
}
export interface CarDoc extends mongoose.Document {
  make: string;
  purchasePrice: number;
  purchaseDate: string;
  state?: CarState;
  pictures: Array<ImageDoc>;
  repairs?: Array<RepairDoc>;
  sales?: Array<SaleDoc>;
}

interface CarModel extends mongoose.Model<CarDoc> {
  build(attrs: CarAttrs): CarDoc;
}
const carSchema = new mongoose.Schema({
  make: {
    type: String,
    required: true,
  },
  purchasePrice: {
    type: Number,
    required: true,
  },
  purchaseDate: {
    type: String,
    required: true,
  },
  repairs: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Repair",
    },
  ],
  state: {
    type: String,
    required: true,
    enum: Object.values(CarState),
    default: CarState.Available,
  },
  pictures: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Image",
      required: true,
    },
  ],
  sale: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Sale",
  },
});

carSchema.statics.build = (attrs: CarAttrs) => {
  return new Car(attrs);
};
const Car = mongoose.model<CarDoc, CarModel>("Car", carSchema);
export default Car;
```

6. update image model ts

```ts
import mongoose from "mongoose";

interface ImageAttrs {
  name: string;
  img: {
    data: Buffer;
    contentType: string;
  };
  src?: string;
}
export interface ImageDoc extends mongoose.Document {
  name: string;
  img: {
    data: Buffer;
    contentType: string;
  };
  src?: string;
}

interface ImageModel extends mongoose.Model<ImageDoc> {
  build(attrs: ImageAttrs): ImageDoc;
}

const imageSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  img: {
    data: { type: Buffer },
    contentType: String,
  },
  src: {
    type: String,
  },
});

imageSchema.pre("save", async function () {
  const doc = this as unknown as ImageDoc;

  const img = doc.get("img");
  const base64 = img.data.toString("base64");
  const src = `data:${img.contentType};base64,${base64}`;

  doc.set("src", src);
});
imageSchema.statics.build = (attrs: ImageAttrs) => {
  return new Image(attrs);
};
const Image = mongoose.model<ImageDoc, ImageModel>("Image", imageSchema);
export default Image;
```

# step 11 : refactor the user check middleware

1. the user check may be used in multiple routes, so we need to refactor the middleware, middleware->request-auth.ts

```ts
import { Request, Response, NextFunction } from "express";
import User from "../../models/user";
import { NotAuthorizedError } from "../";

export const requireAuth = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (!req.currentUser) throw new NotAuthorizedError();

  const user = await User.findById(req.currentUser?.userId);

  if (!user) throw new NotAuthorizedError();

  next();
};
```

2. refactor the new.ts

```ts
import { NextFunction, Response, Request, Router } from "express";
import {
  BadRequestError,
  uploadDir,
  uploadImages,
  requireAuth,
} from "../../common";

import fs from "fs";
import path from "path";
import Image from "../../models/image";
import Car from "../../models/car";

const router = Router();

router.post(
  "/car/new",
  requireAuth,
  uploadImages,
  async (req: Request, res: Response, next: NextFunction) => {
    // req.files: extract all files
    // create an images
    // create a new car and add the images to the car doc
    // save the car doc
    // return the car doc to the client
    const { make, purchasePrice, purchaseDate } = req.body;
    const userId = req.currentUser!.userId; // tell ts that req.currentUser is not null
    if (!req.files) throw new BadRequestError("Images are required");
    let files: Array<any>;
    if (typeof req.files === "object") {
      files = Object.values(req.files).flat();
    } else {
      files = [...req.files];
    }
    const imagesData = files.map((file) => {
      return {
        name: make,
        img: {
          data: fs.readFileSync(path.join(uploadDir + file.filename)),
          contentType: file.mimetype,
        },
      };
    });
    const images = await Image.create(imagesData);
    files.forEach((file) => fs.unlink(file.path, (err) => next(err)));
    const car = Car.build({
      make,
      purchasePrice,
      purchaseDate,
      pictures: images,
      user: userId,
    });
    await car.save();
    return res.status(201).send(car);
  },
);
export { router as newCarRouter };
```

# step 12 : car update route

1. routes->car->update.ts

```ts
import { NextFunction, Response, Router, Request } from "express";
import {
  requireAuth,
  BadRequestError,
  NotAuthorizedError,
  uploadImages,
  uploadDir,
} from "../../common";
import Car from "../../models/car";
import Image from "../../models/image";
import fs from "fs";
import path from "path";

const router = Router();

router.post(
  "/car/update/:carId",
  requireAuth,
  uploadImages,
  async (req: Request, res: Response, next: NextFunction) => {
    const { make, purchaseDate, purchasePrice } = req.body;

    const { carId } = req.params;

    if (!carId) throw new BadRequestError("cart id is required!");

    const existingCar = await Car.findById(carId);

    if (!existingCar) throw new BadRequestError("car not found!");

    if (req.currentUser!.userId !== existingCar.user.toString()) {
      throw new NotAuthorizedError();
    }

    const car = existingCar.set({
      make,
      purchaseDate,
      purchasePrice,
    });
    await car.save();
    return res.status(200).send(car);
  },
);

export { router as updateCarRouter };
```

2. refactor the user.ts for the interface

```ts
import mongoose from "mongoose";
import { Auth } from "../common/services/auth";
import { CarDoc } from "./car";
import { SaleDoc } from "./sale";
interface UserAttrs {
  email: string;
  password: string;
  cars: Array<CarDoc>;
  sales: Array<SaleDoc>;
}

export interface UserDoc extends mongoose.Document {
  id: string;
  email: string;
  password: string;
  cars: Array<CarDoc>;
  sales: Array<SaleDoc>;
}

interface UserModel extends mongoose.Model<UserDoc> {
  build(attrs: UserAttrs): UserDoc;
}
const userSchema = new mongoose.Schema<UserDoc>(
  {
    email: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    cars: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Car",
      },
    ],
    sales: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Sale",
      },
    ],
  },
  {
    toJSON: {
      transform(doc, ret: any) {
        ret.id = ret._id;
        delete ret._id;
        delete ret.password;
      },
    },
  },
);

userSchema.pre("save", async function () {
  if (this.isModified("password")) {
    const hashed = await Auth.pwdToHash(this.get("password"));
    this.set("password", hashed);
  }
});
userSchema.statics.build = (attrs: UserAttrs) => {
  return new User(attrs);
};

const User = mongoose.model<UserDoc, UserModel>("User", userSchema);
export default User;
```

# step 13 : update car route with update image

1. routes->car->update.ts by adding update image

```ts
import { NextFunction, Response, Router, Request } from "express";
import {
  requireAuth,
  BadRequestError,
  NotAuthorizedError,
  uploadImages,
  uploadDir,
} from "../../common";
import Car from "../../models/car";
import Image from "../../models/image";
import fs from "fs";
import path from "path";
const router = Router();

router.post(
  "/car/update/:carId",
  requireAuth,
  uploadImages,
  async (req: Request, res: Response, next: NextFunction) => {
    const { make, purchaseDate, purchasePrice, deletedImagesIds } = req.body;

    const { carId } = req.params;

    if (!carId) throw new BadRequestError("cart id is required!");

    const existingCar = await Car.findById(carId);

    if (!existingCar) throw new BadRequestError("car not found!");

    if (req.currentUser!.userId !== existingCar.user.toString()) {
      throw new NotAuthorizedError();
    }

    let files: Array<any>;
    let images: Array<any> | undefined;
    if (typeof req.files === "object") {
      files = Object.values(req.files).flat();
    } else {
      files = req.files ? [...req.files] : [];
    }
    if (req.files) {
      const imagesData = files.map((file) => {
        return {
          name: make,
          img: {
            data: fs.readFileSync(path.join(uploadDir + file.filename)),
            contentType: file.mimetype,
          },
        };
      });
      images = await Image.create(imagesData);
    }
    if (deletedImagesIds) {
      await Image.deleteMany({ _id: { $in: deletedImagesIds } });
    }
    let car = await Car.findOneAndUpdate(
      { _id: existingCar._id },
      {
        $pull: { pictures: { $in: deletedImagesIds || [] } },
        $set: { make, purchaseDate, purchasePrice },
      },
      { new: true },
    );

    car = await Car.findOneAndUpdate(
      { _id: existingCar._id },
      {
        $push: { pictures: { $each: images || [] } },
      },
      { new: true },
    );
    return res.status(200).send(car);
  },
);

export { router as updateCarRouter };
```

# 一、為什麼你寫了 **2 次 findOneAndUpdate**？

因為你要做 **3 件不同的 MongoDB 操作**，但**一次 findOneAndUpdate 不能同時寫 3 種**：

1. **刪除舊圖片 ID**
   `$pull: { pictures: $in: deletedImagesIds }`
2. **更新汽車基本資料**
   `$set: { make, purchaseDate... }`
3. **加入新圖片 ID**
   `$push: { pictures: $each: images }`

---

### 問題：

**MongoDB 不允許在同一個 update 裡同時寫 `$set` + `$pull` + `$push`**
→ 語法會衝突

所以你才拆成 **2 次**：

1. 第一次：`$set` + `$pull`
2. 第二次：`$push`

---

# 二、但其實 **可以一次完成！**

你可以把 **所有操作寫在同一個 findOneAndUpdate 裡**！

```ts
{
  $set: { make, purchaseDate, purchasePrice },
  $pull: { pictures: { $in: deletedImagesIds || [] } },
  $push: { pictures: { $each: newImageIds } }
}
```

這是完全合法的 ✅

---

# 三、你程式碼的 **重大錯誤（會爆炸）**

```ts
$push: {
  pictures: {
    $each: images || [];
  }
}
```

這裡 **images 是完整文件**，但你的 `pictures` 欄位應該存 **ObjectId**！

所以必須：

```ts
const newImageIds = images?.map((img) => img._id) || [];
```

---

# 四、**專業重構版（1 次 update 完成、無 TS 錯誤、可直接使用）**

我幫你把整支 API 改成 **乾淨、安全、高效、專業** 的版本：

```ts
import { NextFunction, Response, Router, Request } from "express";
import {
  requireAuth,
  BadRequestError,
  NotAuthorizedError,
  uploadImages,
  uploadDir,
} from "../../common";
import Car from "../../models/car";
import Image from "../../models/image";
import fs from "fs";
import path from "path";

const router = Router();

router.post(
  "/car/update/:carId",
  requireAuth,
  uploadImages,
  async (req: Request, res: Response, next: NextFunction) => {
    const { make, purchaseDate, purchasePrice, deletedImagesIds } = req.body;
    const { carId } = req.params;

    if (!carId) throw new BadRequestError("Car id is required!");

    // 查詢舊車資料
    const existingCar = await Car.findById(carId);
    if (!existingCar) throw new BadRequestError("Car not found!");

    // 驗證權限
    if (req.currentUser!.userId !== existingCar.user.toString()) {
      throw new NotAuthorizedError();
    }

    // 處理上傳檔案
    const files = (req.files as Express.Multer.File[]) || [];

    // 建立新圖片
    let newImageIds: string[] = [];
    if (files.length > 0) {
      const imagesData = files.map((file) => ({
        name: make,
        img: {
          data: fs.readFileSync(path.join(uploadDir, file.filename)),
          contentType: file.mimetype,
        },
      }));
      const images = await Image.create(imagesData);
      newImageIds = images.map((img) => img._id.toString());
    }

    // 刪除被標記刪除的圖片
    if (deletedImagesIds?.length) {
      await Image.deleteMany({ _id: { $in: deletedImagesIds } });
    }

    // ==============================================
    // ✅ 一次 update 完成所有操作！
    // ==============================================
    const car = await Car.findOneAndUpdate(
      { _id: carId },
      {
        $set: { make, purchaseDate, purchasePrice },
        $pull: { pictures: { $in: deletedImagesIds || [] } },
        $push: { pictures: { $each: newImageIds } },
      },
      { new: true },
    );

    // 清理上傳檔案
    files.forEach((file) => {
      fs.unlink(file.path, () => {});
    });

    return res.status(200).send(car);
  },
);

export { router as updateCarRouter };
```

---

# 五、超白話總結（3 秒）

### 你用 2 次 findOneAndUpdate

是因為**不知道 $set + $pull + $push 可以寫在一起**

### 現在

**一次完成！**
乾淨、高效、專業、無錯誤 ✅

# Step 14 : delete car route

1. create routes->car->delete.ts

```ts
import { NextFunction, Response, Router, Request } from "express";
import { requireAuth, BadRequestError, CarState } from "../../common";
import Car from "../../models/car";
import Image from "../../models/image";

const router = Router();

router.delete(
  "/car/delete/:carId",
  requireAuth,
  async (req: Request, res: Response, next: NextFunction) => {
    const { carId } = req.params;

    const car = await Car.findById(carId);

    if (!car) throw new BadRequestError("car not found");

    if (car.state === CarState.Sold)
      throw new BadRequestError("you cannot delete a car that has been sold!");

    try {
      await Image.deleteMany({
        _id: { $in: car.pictures.map((p) => p.toString()) },
      });
      await Car.findByIdAndDelete(carId);
    } catch (err) {
      next(err);
    }

    return res.status(200).json({ success: true });
  },
);

export { router as deleteCarRouter };
```

# Step 15 : show car route

1. create routes->car->show-one.ts

```ts
import { requireAuth, BadRequestError, NotAuthorizedError } from "../../common";
import { NextFunction, Response, Router, Request } from "express";
import Car from "../../models/car";

const router = Router();

router.get(
  "/car/show-one/:carId",
  requireAuth,
  async (req: Request, res: Response, next: NextFunction) => {
    const { carId } = req.params;
    if (!carId) throw new BadRequestError("car id is required!");

    const car = await Car.findById(carId).populate("pictures");

    if (!car) throw new BadRequestError("car not found!");

    if (car.user.toString() !== req.currentUser!.userId)
      throw new NotAuthorizedError();

    return res.status(200).send(car);
  },
);

export { router as showOneCarRouter };
```

2. create routes->car->show-all.ts

```ts
import { requireAuth, BadRequestError, NotAuthorizedError } from "../../common";
import { NextFunction, Response, Router, Request } from "express";
import Car from "../../models/car";

const router = Router();

router.get(
  "/car/show-all/",
  requireAuth,
  async (req: Request, res: Response, next: NextFunction) => {
    const cars = await Car.find({ user: req.currentUser!.userId }).populate(
      "pictures",
    );

    if (!cars) throw new BadRequestError("cars not found!");

    return res.status(200).send(cars);
  },
);

export { router as showAllCarRouter };
```

# step 16 : repair route

1. create routes->car->repair.ts

```ts
import { NextFunction, Response, Router, Request } from "express";
import { BadRequestError, requireAuth, RepairType } from "../../common";
import Repair from "../../models/repair";
import Car from "../../models/car";

const router = Router();

router.post(
  "/new/repair/:carId",

  requireAuth,
  async (req: Request, res: Response, next: NextFunction) => {
    const { description, totalCost, type } = req.body;
    const { carId } = req.params;
    const validTypes = Object.values(RepairType).some((item) => item === type);
    if (!validTypes) throw new BadRequestError("Invalid repair type");
    const repair = Repair.build({
      description,
      type,
      totalCost,
    });

    await repair.save();

    const car = await Car.findOneAndUpdate(
      { _id: carId },
      { $push: { repairs: repair } },
      { new: true },
    );

    return res.status(201).send(car);
  },
);

export { router as newRepairRouter };
```

2. fixed typo bugs in repair models

```ts
import mongoose from "mongoose";
import { RepairType } from "../common";
interface RepairAttrs {
  description: string;
  totalCost: number;
  type: RepairType;
}
export interface RepairDoc extends mongoose.Document {
  description: string;
  totalCost: number;
  type: RepairType;
}
interface RepairModel extends mongoose.Model<RepairDoc> {
  build(attrs: RepairAttrs): RepairDoc;
}
const repairSchema = new mongoose.Schema({
  description: {
    type: String,
    required: true,
  },
  totalCost: {
    type: Number,
    required: true,
  },
  type: {
    type: String,
    required: true,
    enum: Object.values(RepairType),
  },
});

repairSchema.statics.build = (attrs: RepairAttrs) => {
  return new Repair(attrs);
};
const Repair = mongoose.model<RepairDoc, RepairModel>("Repair", repairSchema);
export default Repair;
```

# step 17 : rapir update route

1. create routes->car->update.ts

```ts
import { NextFunction, Response, Router, Request } from "express";
import { requireAuth, BadRequestError, NotAuthorizedError } from "../../common";
import Repair from "../../models/repair";
import User from "../../models/user";
import Car from "../../models/car";
const router = Router();

router.post(
  "/repair/update/:carId/:repairId",
  requireAuth,
  async (req: Request, res: Response, next: NextFunction) => {
    const { description, totalCost, type } = req.body;

    const { carId, repairId } = req.params;

    const repair = await Repair.findById(repairId);

    if (!repair) throw new BadRequestError("repair document not found!");
    const car = await Car.findById(carId);
    if (!car) throw new BadRequestError("Car not found");
    if (car.user.toString() !== req.currentUser!.userId) {
      throw new NotAuthorizedError();
    }

    repair.set({
      description,
      totalCost,
      type,
    });

    await repair.save();

    return res.status(200).send(repair);
  },
);

export { router as updateRepairRouter };
```

# step 18 : repair delete route

1. create routes->repair->delete.ts

```ts
import { NextFunction, Response, Router, Request } from "express";
import { requireAuth, NotAuthorizedError, BadRequestError } from "../../common";
import Car from "../../models/car";
import Repair from "../../models/repair";

const router = Router();

router.delete(
  "/repair/delete/:carId/:repairId",
  requireAuth,
  async (req: Request, res: Response, next: NextFunction) => {
    const { repairId, carId } = req.params;

    let car = await Car.findById(carId);

    if (!car) throw new BadRequestError("car not found!");

    if (car.user.toString() !== req.currentUser!.userId)
      throw new NotAuthorizedError();

    try {
      await Repair.findByIdAndDelete(repairId);

      car = await Car.findOneAndUpdate(
        { _id: carId },
        { $pull: { repairs: repairId } },
        { new: true },
      );
    } catch (err) {
      throw new BadRequestError("something went wrong");
    }

    return res.status(201).send(car);
  },
);

export { router as deleteRepairRouter };
```

# step 19 : repair show one/all route

1. create routes->repair->show-one.ts

```ts
import { NextFunction, Response, Router, Request } from "express";
import { requireAuth, BadRequestError } from "../../common";
import Repair from "../../models/repair";

const router = Router();

router.get(
  "/repair/:repairId",
  requireAuth,
  async (req: Request, res: Response, next: NextFunction) => {
    const { repairId } = req.params;
    const repair = await Repair.findById(repairId);

    if (!repair) throw new BadRequestError("repair not found!");

    return res.status(200).send(repair);
  },
);

export { router as showOneRepairRouter };
```

2. create routes->repair->show-all.ts

```ts
import { NextFunction, Response, Router, Request } from "express";
import { requireAuth, BadRequestError } from "../../common";
import Car from "../../models/car";

const router = Router();

router.get(
  "/repair/all/:carId",
  requireAuth,
  async (req: Request, res: Response, next: NextFunction) => {
    const { carId } = req.params;
    const car = await Car.findById(carId).populate("repairs");

    if (!car) throw new BadRequestError("car not found!");

    return res.status(200).send(car.repairs);
  },
);

export { router as showAllRepairRouter };
```

3. create routes->repair->repair-types.ts

```ts
import { NextFunction, Response, Router, Request } from "express";
import { requireAuth, RepairType } from "../../common";

const router = Router();

router.get(
  "/repair/types",
  requireAuth,
  async (req: Request, res: Response, next: NextFunction) => {
    return res.status(200).send(Object.values(RepairType));
  },
);

export { router as getTypesRepairRouter };
```

# Step 30 : sale route

1. create routes->sale->new.ts

```ts
import { NextFunction, Response, Router, Request } from "express";
import { requireAuth, BadRequestError, CarState } from "../../common";
import Car from "../../models/car";
import Sale from "../../models/sale";

const router = Router();

router.post(
  "/sale/new/:carId",
  requireAuth,
  async (req: Request, res: Response, next: NextFunction) => {
    const { saleDate, salePrice } = req.body;

    const { carId } = req.params;

    const car = await Car.findById(carId).populate("repairs");

    if (!car) throw new BadRequestError("car not found!");

    // profit = salePrice - (purchasePrice + repairsTotalCost);
    let repairsTotalCost: number = 0;
    if (car.repairs) {
      const allRepairsCosts =
        car.repairs?.length > 0
          ? car.repairs.map((repair) => repair.totalCost)
          : [];
      repairsTotalCost = allRepairsCosts.reduce((prv, cur) => prv + cur);
    }

    const sale = Sale.build({
      saleDate,
      salePrice,
      profit: salePrice - (car.purchasePrice + repairsTotalCost),
      car,
    });

    await sale.save();

    car.set({ state: CarState.Sold, sale });
    await car.save();

    return res.status(200).send(sale);
  },
);

export { router as newSaleRouter };
```

2. update the typo in sale.ts and carDoc

```ts
import mongoose from "mongoose";
import { CarDoc } from "./car";

interface SaleAttrs {
  salePrice: number;
  saleDate: string;
  profit: number;
  car: CarDoc;
}
export interface SaleDoc extends mongoose.Document {
  salePrice: number;
  saleDate: string;
  profit: number;
  car: CarDoc;
}
interface SaleModel extends mongoose.Model<SaleDoc> {
  build(attrs: SaleAttrs): SaleDoc;
}

const saleSchema = new mongoose.Schema({
  salePrice: {
    type: Number,
    required: true,
  },
  saleDate: {
    type: String,
    required: true,
  },
  profit: {
    type: Number,
    required: true,
  },
  car: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Car",
    required: true,
  },
});
saleSchema.statics.build = (attrs: SaleAttrs) => {
  return new Sale(attrs);
};
const Sale = mongoose.model<SaleDoc, SaleModel>("Sale", saleSchema);
export default Sale;
```

3. create routes->sale->update.ts

```ts
import { BadRequestError, requireAuth } from "../../common";
import { NextFunction, Response, Router, Request } from "express";
import Sale from "../../models/sale";

const router = Router();

router.post(
  "/sale/update/:saleId",
  requireAuth,
  async (req: Request, res: Response, next: NextFunction) => {
    const { saleDate, salePrice } = req.body;
    const { saleId } = req.params;

    const sale = await Sale.findById(saleId);

    if (!sale) throw new BadRequestError("sale document not found!");

    sale.set({
      saleDate,
      salePrice,
      profit: sale.profit - (sale.salePrice - salePrice),
    });

    await sale.save();

    return res.status(201).send(sale);
  },
);

export { router as updateSaleRouter };
```

4. create routes->sale->show-all.ts

```ts
import { NextFunction, Response, Router, Request } from "express";
import { requireAuth, BadRequestError } from "../../common";
import User from "../../models/user";

const router = Router();

router.get(
  "/sale/all/",
  requireAuth,
  async (req: Request, res: Response, next: NextFunction) => {
    const user = await User.findById(req.currentUser!.userId).populate("sales");

    if (!user) throw new BadRequestError("user not found");

    return res.status(200).send(user.sales);
  },
);

export { router as showAllSaleRouter };
```

5. create routes->sale->show-one.ts

```ts
import { NextFunction, Response, Router, Request } from "express";
import { requireAuth, BadRequestError } from "../../common";
import Sale from "../../models/sale";

const router = Router();

router.get(
  "/sale/one/:saleId",
  requireAuth,
  async (req: Request, res: Response, next: NextFunction) => {
    const sale = await Sale.findById(req.params.saleId);

    if (!sale) throw new BadRequestError("sale not found!");

    return res.status(200).send(sale);
  },
);

export { router as showOneSaleRouter };
```

6. create routes->sale->delete.ts

```ts
import { NextFunction, Response, Router, Request } from "express";
import Sale from "../../models/sale";
import Car from "../../models/car";
import User from "../../models/user";
import { BadRequestError, CarState } from "../../common";

const router = Router();

router.delete(
  "/sale/delete/:saleId/:carId",
  async (req: Request, res: Response, next: NextFunction) => {
    const { saleId } = req.params;

    const sale = await Sale.findById(saleId).populate("car");

    if (!sale) throw new BadRequestError("sale document not found!");

    try {
      await Sale.findByIdAndDelete(sale._id);
      await Car.findOneAndUpdate(
        { _id: req.params.carId },
        { $set: { state: CarState.Available, sale: null } },
      );
      await User.findOneAndUpdate(
        { _id: req.currentUser!.userId },
        { $pull: { sales: sale._id } },
      );
    } catch (err) {
      next(err);
    }

    return res.status(200).json({ success: true });
  },
);

export { router as deleteSaleRouter };
```

## 當你使用 `.populate("car")`

```ts
const sale = await Sale.findById(saleId).populate("car");
```

Mongoose 會**自動去 Car 集合把車資料找出來**，幫你塞回去！

你拿到的會變成：

```json
{
  "salePrice": 50000,
  "car": {
    "_id": "67890",
    "make": "Tesla",
    "purchasePrice": 30000
  }
}
```

### **這就是 populate 的魔力：ID → 完整文件**

---

# 🚀 為什麼你需要 populate？

如果你想在回傳 sale 時**順便顯示車子資料**，
你一定要用 `.populate("car")`

---

# 🎯 超級重點（你一定要知道）

### **populate 是 Mongoose 的功能，不是 MongoDB 原生的！**

- MongoDB 只存 `_id`
- Mongoose 幫你**自動關聯查詢**
- 這就是為什麼我們要寫 `ref: "Car"`

---

# 你的程式碼裡正確用法

```ts
// 查詢 sale，並且「把 car ID 換成完整車子資料」
const sale = await Sale.findById(saleId).populate("car");
```

7. create index file for all the routers

```ts
export * from "./auth/signin";
export * from "./auth/signout";
export * from "./auth/signup";
export * from "./auth/current-user";

export * from "./car/delete";
export * from "./car/new";
export * from "./car/show-all";
export * from "./car/show-one";
export * from "./car/update";

export * from "./repair/delete";
export * from "./repair/new";
export * from "./repair/show-all";
export * from "./repair/show-one";
export * from "./repair/update";
export * from "./repair/repair-types";

export * from "./sale/delete";
export * from "./sale/new";
export * from "./sale/show-all";
export * from "./sale/show-one";
export * from "./sale/update";
```

8. add all the routes inside main.ts

```ts
import * as dotenv from "dotenv";
dotenv.config();
import express from "express";
import { json, urlencoded } from "body-parser";
import mongoose from "mongoose";
import cookieSession from "cookie-session";
import { ErrorHandler } from "./common/middleware/error-handler";
import { currentUser, NotFoundError } from "./common";
import {
  signinRouter,
  signupRouter,
  signoutRouter,
  currentUserRouter,
  newCarRouter,
  updateCarRouter,
  deleteCarRouter,
  showAllCarRouter,
  showOneCarRouter,
  newSaleRouter,
  updateSaleRouter,
  deleteSaleRouter,
  showAllSaleRouter,
  showOneSaleRouter,
  newRepairRouter,
  updateRepairRouter,
  deleteRepairRouter,
  showAllRepairRouter,
  showOneRepairRouter,
  getTypesRepairRouter,
} from "./routes";
const app = express();
app.set("trust proxy", true);
app.use(urlencoded({ extended: true }));
app.use(json());
app.use(
  cookieSession({
    signed: false,
    secure: false, // https or http
  }),
);
app.use(currentUser);
app.use(signinRouter);
app.use(signupRouter);
app.use(signoutRouter);
app.use(currentUserRouter);
app.use(newCarRouter);
app.use(updateCarRouter);
app.use(deleteCarRouter);
app.use(showAllCarRouter);
app.use(showOneCarRouter);
app.use(newSaleRouter);
app.use(updateSaleRouter);
app.use(deleteSaleRouter);
app.use(showAllSaleRouter);
app.use(showOneSaleRouter);
app.use(newRepairRouter);
app.use(updateRepairRouter);
app.use(deleteRepairRouter);
app.use(showAllRepairRouter);
app.use(showOneRepairRouter);
app.use(getTypesRepairRouter);
app.all("*", async (req, res) => {
  throw new NotFoundError();
});
app.use(ErrorHandler);
const start = async () => {
  if (!process.env.MONGO_URI)
    throw new Error("MONGO_URI is not defined in the environment variables");
  try {
    await mongoose.connect(process.env.MONGO_URI!);
    console.log("mongodb is connected");
  } catch (err) {
    console.error("Failed to connect to MongoDB", err);
  }

  app.listen(3000, () => console.log("server is up and running on port 3000"));
};

start();
```

# Step 31 cors

1. `npm install cors @types/cors`

# 1. 什么是 CORS？

**CORS = Cross-Origin Resource Sharing**
中文：**跨域资源共享**

简单讲：

### **它是浏览器的安全规则，用来限制“前端”能不能访问“后端”**

---

# 2. 为什么会出现跨域问题？

你的项目结构一定是这样：

- **前端 (React/Vue/网页)** 运行在：
  `http://localhost:3000`
- **后端 (Node Express TS)** 运行在：
  `http://localhost:5000`

因为 **端口不一样** → 浏览器认为这是「不同来源」
→ **浏览器会阻止前端访问后端**
→ 前端报错：

### `Access to XMLHttpRequest at '...' from origin '...' has been blocked by CORS policy`

---

# 3. **cors 这个包是干嘛的？**

### **它让后端允许前端访问！**

它在后端开启权限，告诉浏览器：

### ✅ "我允许这个前端来调用我！"

如果你**不装 cors**：

- 前端永远无法调用后端 API
- 你的项目完全无法运行

# **超精准回答：你说得对！但我给你讲清楚**

## **你在生产环境用 Nginx → 确实不需要在 Node 里装 cors**

我用**最简单、最真实**的话告诉你：

---

# **1. 为什么开发环境需要 cors？**

因为开发时：

- 前端：`localhost:3000`
- 后端：`localhost:5000`

**不同端口 = 跨域**
浏览器会拦截，所以必须用 `cors` 包允许。

---

# **2. 为什么生产环境（Nginx）不需要 cors？**

因为 **Nginx 会把前后端变成「同一个域名」**

例如：

- 前端：`https://yourdomain.com`
- 后端 API：`https://yourdomain.com/api`

**完全同域 → 没有跨域问题 → 不需要 cors！**

Nginx 直接代理转发，浏览器不认为是跨域。

---

# **3. 结论（最重要）**

## ✅ **开发环境：需要 cors**

## ✅ **生产环境（Nginx 代理）：完全不需要 cors**

## ✅ **你可以把 cors 从生产依赖中移除**

---

# **4. 你现在应该怎么做？（最标准做法）**

## 只在开发时启用 CORS，生产环境关闭

```typescript
import cors from "cors";

if (process.env.NODE_ENV === "development") {
  app.use(cors());
}
```

这样：

- 开发正常用
- 生产不加载，更安全、更快

---

# **最终超级总结**

## **CORS 只是解决开发时的跨域**

## **Nginx 部署 = 无跨域 = 不需要 CORS**

```typescript
app.use(
  cors({
    origin: "http://localhost:8080",
    credentials: true,
    optionsSuccessStatus: 200,
  }),
);
```

# 1. **origin: "http://localhost:8080"**

## 意思：

**只允许这个地址的前端访问我的后端**

- 你的前端跑在 `8080`
- 其他网址（如别人的网站、localhost:3000、线上域名）**都不能调用你的 API**

## 作用：

**安全！防止别人的网站盗用你的后端。**

---

# 2. **credentials: true**

## 意思：

**允许前端发送 cookie、session、token 到后端**

如果你要做：

- 登录
- 身份验证
- JWT / Cookie 鉴权

**必须开 credentials: true**

否则：
前端 → 后端 **带不上身份信息** → 永远登录失败

---

# 3. **optionsSuccessStatus: 200**

## 意思：

**兼容旧浏览器（IE / 旧版 Chrome）的预检请求**

浏览器在发送跨域请求前，会先发一个 `OPTIONS` 检查
有些旧浏览器对 204 状态码有 bug
所以强制返回 **200** 避免报错

## 99% 情况你不用管，加上就对了

# Step 32 : validatation router

1. `npm install express-validator @types/express-validator`
2. add the validator into signup route, routes->auth->signup.ts

```ts
import { Router, Request, Response, NextFunction } from "express";
import User from "../../models/user";
const router = Router();
import { BadRequestError, RequestValidationError } from "../../common";
import Auth from "../../common/services/auth";
import { body, validationResult } from "express-validator";
router.post(
  "/signup",
  [
    body("email")
      .not()
      .isEmpty()
      .isEmail()
      .withMessage("a valid email is required"),

    body("password")
      .not()
      .isEmpty()
      .isLength({ min: 6 })
      .withMessage("a valid password is required"),
  ],
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      throw new RequestValidationError(errors.array());
    }
    const { email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) throw new BadRequestError("Email already in use");
    // this is for backend
    const newUser = User.build({ email, password });
    await newUser.save();
    // gen JWT for frontend session
    const jwt = Auth.generateJWT({ email, userId: newUser.id });
    // register jwt in session
    req.session = { jwt };
    // send the user doc
    res.status(201).send(newUser);
  },
);

export { router as signupRouter };
```

3. need to create another file -> request-validation-error.ts

```ts
import { ValidationError } from "express-validator";
import { CustomError } from "..";

export class RequestValidationError extends CustomError {
  statusCode = 400;

  constructor(public errors: ValidationError[]) {
    super("Invalid request");

    Object.setPrototypeOf(this, RequestValidationError.prototype);
  }

  serializeErrors() {
    return this.errors.map((error) => {
      if ("path" in error) {
        return { message: error.msg, field: error.path };
      }

      return { message: error.msg, field: "unknown" };
    });
  }
}
```

4. refactor the validation to middleware, middleware->validation-error.ts

```ts
import { Request, Response, NextFunction } from "express";
import { validationResult } from "express-validator";
import { RequestValidationError } from "../errors/request-validation-error";

export const validateRequest = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    next(new RequestValidationError(errors.array()));
  }

  next();
};
```

5. refactor common->index.ts

```ts
export * from "./types/car-state";
export * from "./types/repair-type";
export * from "./errors/bad-request-error";
export * from "./errors/custom-error";
export * from "./errors/database-connection-error";
export * from "./errors/not-authorized-error";
export * from "./errors/not-found-error";
export * from "./errors/request-validation-error";

export * from "./constants";
export * from "./services/auth";
export * from "./middleware/current-user";
export * from "./middleware/error-handler";
export * from "./middleware/require-auth";
export * from "./middleware/upload-img";
export * from "./middleware/validate-request";
```

6. update the signup router

```ts
import { Router, Request, Response, NextFunction } from "express";
import User from "../../models/user";
const router = Router();
import { BadRequestError, validateRequest } from "../../common";
import Auth from "../../common/services/auth";
import { body } from "express-validator";
router.post(
  "/signup",
  [
    body("email")
      .not()
      .isEmpty()
      .isEmail()
      .withMessage("a valid email is required"),

    body("password")
      .not()
      .isEmpty()
      .isLength({ min: 6 })
      .withMessage("a valid password is required"),
  ],
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    const { email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) throw new BadRequestError("Email already in use");
    // this is for backend
    const newUser = User.build({ email, password });
    await newUser.save();
    // gen JWT for frontend session
    const jwt = Auth.generateJWT({ email, userId: newUser.id });
    // register jwt in session
    req.session = { jwt };
    // send the user doc
    res.status(201).send(newUser);
  },
);

export { router as signupRouter };
```

7. refactor the repair->new.ts for validation of type

```ts
import { NextFunction, Response, Router, Request } from "express";
import { requireAuth, RepairType, validateRequest } from "../../common";
import Repair from "../../models/repair";
import Car from "../../models/car";
import { body } from "express-validator";
const router = Router();

router.post(
  "/new/repair/:carId",
  [
    body("type")
      .custom((value, { req }) => {
        return Object.values(RepairType).some((item) => item === value);
      })
      .withMessage(
        "type should be one of the following: " + Object.values(RepairType),
      ),
  ],
  validateRequest,
  requireAuth,
  async (req: Request, res: Response, next: NextFunction) => {
    const { description, totalCost, type } = req.body;
    const { carId } = req.params;

    const repair = Repair.build({
      description,
      type,
      totalCost,
    });

    await repair.save();

    const car = await Car.findOneAndUpdate(
      { _id: carId },
      { $push: { repairs: repair } },
      { new: true },
    );

    return res.status(201).send(car);
  },
);

export { router as newRepairRouter };
```

# step 33: testing

1. cut the main.ts to app.ts

```ts
import * as dotenv from "dotenv";
dotenv.config();
import express from "express";
import { json, urlencoded } from "body-parser";
import cookieSession from "cookie-session";
import { ErrorHandler } from "./common/middleware/error-handler";
import { currentUser, NotFoundError } from "./common";
import {
  signinRouter,
  signupRouter,
  signoutRouter,
  currentUserRouter,
  newCarRouter,
  updateCarRouter,
  deleteCarRouter,
  showAllCarRouter,
  showOneCarRouter,
  newSaleRouter,
  updateSaleRouter,
  deleteSaleRouter,
  showAllSaleRouter,
  showOneSaleRouter,
  newRepairRouter,
  updateRepairRouter,
  deleteRepairRouter,
  showAllRepairRouter,
  showOneRepairRouter,
  getTypesRepairRouter,
} from "./routes";
import cors from "cors";
const app = express();
app.set("trust proxy", true);
app.use(urlencoded({ extended: true }));
app.use(json());
app.use(
  cors({
    origin: "http://localhost:8080",
    credentials: true,
    optionsSuccessStatus: 200,
  }),
);
app.use(
  cookieSession({
    signed: false,
    secure: false, // https or http
  }),
);
app.use(currentUser);
app.use(signinRouter);
app.use(signupRouter);
app.use(signoutRouter);
app.use(currentUserRouter);
app.use(newCarRouter);
app.use(updateCarRouter);
app.use(deleteCarRouter);
app.use(showAllCarRouter);
app.use(showOneCarRouter);
app.use(newSaleRouter);
app.use(updateSaleRouter);
app.use(deleteSaleRouter);
app.use(showAllSaleRouter);
app.use(showOneSaleRouter);
app.use(newRepairRouter);
app.use(updateRepairRouter);
app.use(deleteRepairRouter);
app.use(showAllRepairRouter);
app.use(showOneRepairRouter);
app.use(getTypesRepairRouter);
app.all("*", async (req, res) => {
  throw new NotFoundError();
});
app.use(ErrorHandler);

export { app };
```

2. main.ts

```ts
import mongoose from "mongoose";
import { app } from "./app";
const start = async () => {
  if (!process.env.MONGO_URI)
    throw new Error("MONGO_URI is not defined in the environment variables");
  try {
    await mongoose.connect(process.env.MONGO_URI!);
    console.log("mongodb is connected");
  } catch (err) {
    console.error("Failed to connect to MongoDB", err);
  }

  app.listen(3000, () => console.log("server is up and running on port 3000"));
};

start();
```

3. `npm install -D mongodb-memory-server`

## **What is `mongodb-memory-server`?**

It’s a **package that spins up a REAL MongoDB server IN MEMORY** (RAM) automatically for **TESTING**.

---

## **Why do you need it?**

### **For Unit / Integration Testing!**

When you write tests for your Node + Express + Mongoose API:

- You **don’t want to use your real database**
- You **don’t want to manually install MongoDB** on every machine
- You want a **fresh, empty database** for every test
- You want it **fast & isolated**

**This package does ALL THAT FOR YOU.**

---

## **How it works (simple):**

1. When your tests start → it **downloads MongoDB binaries once**
2. It runs MongoDB **in your computer’s RAM** (no data saved to disk)
3. Each test gets a **brand new empty database**
4. When tests finish → it **shuts down & deletes everything**

---

## **Why you need it for YOUR project:**

You’re building:

- Car API
- Repair API
- Sale API
- User Auth

When you test these APIs:

- You **don’t want test data polluting your real DB**
- You want tests **fast**
- You want tests **isolated**

---

## **Example setup you’ll write (for your tests):**

```typescript
import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";

let mongo: MongoMemoryServer;

// Before all tests
beforeAll(async () => {
  mongo = await MongoMemoryServer.create();
  const uri = mongo.getUri();
  await mongoose.connect(uri);
});

// Clear database between tests
beforeEach(async () => {
  const collections = await mongoose.connection.db.collections();
  for (let collection of collections) {
    await collection.deleteMany({});
  }
});

// Stop mongo after tests
afterAll(async () => {
  await mongo.stop();
  await mongoose.connection.close();
});
```

2. `npm install -D supertest @types/supertest`

**supertest = 专门用来测试 Express / Node API 的工具**
它可以**模拟浏览器发送 HTTP 请求**（GET / POST / PUT / DELETE），让你自动化测试 API 是否正常工作。

---

# **它能做什么？（你马上就能用）**

你不用手动开服务器、不用 Postman、不用浏览器
直接在**测试代码里**调用你的 API：

```ts
const response = await request(app).post("/api/car").send({
  make: "Tesla",
  price: 50000,
});
```

它会：

- 启动你的 Express 应用
- 发送请求
- 返回结果
- 让你判断是否正确

---

# **为什么要和 mongodb-memory-server 一起用？**

这是 **后端测试黄金组合**：

- **mongodb-memory-server**：提供临时测试数据库
- **supertest**：模拟请求测试 API

一起用 = **真正完整的自动化测试** ✅

---

# **最简单的例子（你一看就懂）**

```ts
import request from "supertest";
import { app } from "../app";

it("测试获取汽车列表", async () => {
  const res = await request(app).get("/api/cars").expect(200); // 预期返回 200

  expect(res.body.length).toBeGreaterThan(0);
});
```

---

# **核心功能**

- 发送 GET / POST / PUT / DELETE
- 带 body
- 带 header
- 带 cookie
- 直接判断状态码
- 直接判断返回数据
- **不需要监听端口！**

3. `npm install -D jest @types/jest ts-jest`
4. update the package.json

```json
{
  "name": "car_nodejs_typescript",
  "version": "1.0.0",
  "description": "nvm use 24.10.0",
  "main": "/dist/main.js",
  "scripts": {
    "dev": "nodemon -e ts --exec \"npm run compile\"",
    "build": "rimraf dist && tsc",
    "start": "node dist/main.js",
    "type-check": "tsc --noEmit",
    "compile": "tsc && node ./dist/main.js"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node",
    "setupFilesAfterEnv": ["./src/test/setup.ts"]
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "type": "commonjs",
  "devDependencies": {
    "@types/jest": "^30.0.0",
    "@types/node": "^22.10.10",
    "@types/supertest": "^7.2.0",
    "jest": "^30.3.0",
    "mongodb-memory-server": "^11.0.1",
    "nodemon": "^3.1.14",
    "rimraf": "^6.0.1",
    "supertest": "^7.2.2",
    "ts-jest": "^29.4.9",
    "typescript": "^5.9.3"
  },
  "dependencies": {
    "@types/body-parser": "^1.19.6",
    "@types/cookie-session": "^2.0.49",
    "@types/cors": "^2.8.19",
    "@types/dotenv": "^6.1.1",
    "@types/express": "^5.0.6",
    "@types/express-validator": "^2.20.33",
    "@types/jsonwebtoken": "^9.0.10",
    "@types/mongoose": "^5.11.96",
    "@types/multer": "^2.1.0",
    "body-parser": "^2.2.2",
    "cookie-session": "^2.1.1",
    "cors": "^2.8.6",
    "dotenv": "^17.3.1",
    "express": "^5.2.1",
    "express-validator": "^7.3.2",
    "jsonwebtoken": "^9.0.3",
    "mongoose": "^9.3.3",
    "multer": "^2.1.1"
  }
}
```

1. create test folder->setup.ts

```ts
import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";
import { app } from "../app";
import request from "supertest";

declare global {
  var signin: () => Promise<string[]>;
}
let mongo: MongoMemoryServer;
beforeAll(async () => {
  jest.setTimeout(60000);
  process.env.JWT_KEY = "jdhifhjfjkfjjf";
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

  mongo = await MongoMemoryServer.create();
  let mongoURI = await mongo.getUri();

  await mongoose.connect(mongoURI);
});

beforeEach(async () => {
  const db = mongoose.connection.db;
  if (!db) return;
  const collections = await db.collections();

  for (let collection of collections) {
    await collection.deleteMany({});
  }
});

afterAll(async () => {
  await mongo.stop();
  await mongoose.connection.close();
});

global.signin = async () => {
  const email = "test@test.com";
  const password = "password";

  const res = await request(app)
    .post("/signup")
    .send({
      email,
      password,
    })
    .expect(201);

  const cookie = res.get("Set-Cookie");

  return cookie || [];
};
```

2. create **test** folder under auth->**test**->signup.test.ts

```ts
import request from "supertest";
import { app } from "../../../app";

it("returns 201 on successful signup", async () => {
  return request(app)
    .post("/signup")
    .send({
      email: "test@test.com",
      password: "password",
    })
    .expect(201);
});

it("sets the cookie after successful signup", async () => {
  const res = await request(app)
    .post("/signup")
    .send({
      email: "test@test.com",
      password: "password",
    })
    .expect(201);

  expect(res.get("Set-Cookie")).toBeDefined();
});
```

3. after running the test, I got errors which I need to fix,
4. delete the jtest part, becuase we set the jtest.config

```json
{
  "name": "car_nodejs_typescript",
  "version": "1.0.0",
  "description": "nvm use 24.10.0",
  "main": "/dist/main.js",
  "scripts": {
    "dev": "nodemon -e ts --exec \"npm run compile\"",
    "jest-cli": "jest",
    "test": "jest --watchAll --no-cache",
    "build": "rimraf dist && tsc",
    "start": "node dist/main.js",
    "type-check": "tsc --noEmit",
    "compile": "tsc && node ./dist/main.js"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "type": "commonjs",
  "devDependencies": {
    "@types/jest": "^30.0.0",
    "@types/node": "^22.10.10",
    "@types/supertest": "^7.2.0",
    "jest": "^30.3.0",
    "mongodb-memory-server": "^11.0.1",
    "nodemon": "^3.1.14",
    "rimraf": "^6.0.1",
    "supertest": "^7.2.2",
    "ts-jest": "^29.4.9",
    "typescript": "^5.9.3"
  },
  "dependencies": {
    "@types/body-parser": "^1.19.6",
    "@types/cookie-session": "^2.0.49",
    "@types/cors": "^2.8.19",
    "@types/dotenv": "^6.1.1",
    "@types/express": "^5.0.6",
    "@types/express-validator": "^2.20.33",
    "@types/jsonwebtoken": "^9.0.10",
    "@types/mongoose": "^5.11.96",
    "@types/multer": "^2.1.0",
    "body-parser": "^2.2.2",
    "cookie-session": "^2.1.1",
    "cors": "^2.8.6",
    "dotenv": "^17.3.1",
    "express": "^5.2.1",
    "express-validator": "^7.3.2",
    "jsonwebtoken": "^9.0.3",
    "mongoose": "^9.3.3",
    "multer": "^2.1.1"
  }
}
```

5. update the jtest.config to look for test.ts

```js
module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  setupFilesAfterEnv: ["./src/test/setup.ts"],
  testTimeout: 60000,
};
```

6. run the test and crash, I need to fix the app.ts

```ts
import * as dotenv from "dotenv";
dotenv.config();
import express from "express";
import { json, urlencoded } from "body-parser";
import cookieSession from "cookie-session";
import { ErrorHandler } from "./common/middleware/error-handler";
import { currentUser, NotFoundError } from "./common";
import {
  signinRouter,
  signupRouter,
  signoutRouter,
  currentUserRouter,
  newCarRouter,
  updateCarRouter,
  deleteCarRouter,
  showAllCarRouter,
  showOneCarRouter,
  newSaleRouter,
  updateSaleRouter,
  deleteSaleRouter,
  showAllSaleRouter,
  showOneSaleRouter,
  newRepairRouter,
  updateRepairRouter,
  deleteRepairRouter,
  showAllRepairRouter,
  showOneRepairRouter,
  getTypesRepairRouter,
} from "./routes";
import cors from "cors";
const app = express();
app.set("trust proxy", true);
app.use(urlencoded({ extended: true }));
app.use(json());
app.use(
  cors({
    origin: "http://localhost:8080",
    credentials: true,
    optionsSuccessStatus: 200,
  }),
);
app.use(
  cookieSession({
    signed: false,
    secure: false, // https or http
  }),
);
app.use(currentUser);
app.use(signinRouter);
app.use(signupRouter);
app.use(signoutRouter);
app.use(currentUserRouter);
app.use(newCarRouter);
app.use(updateCarRouter);
app.use(deleteCarRouter);
app.use(showAllCarRouter);
app.use(showOneCarRouter);
app.use(newSaleRouter);
app.use(updateSaleRouter);
app.use(deleteSaleRouter);
app.use(showAllSaleRouter);
app.use(showOneSaleRouter);
app.use(newRepairRouter);
app.use(updateRepairRouter);
app.use(deleteRepairRouter);
app.use(showAllRepairRouter);
app.use(showOneRepairRouter);
app.use(getTypesRepairRouter);
// replace the all with use
app.use((req, res) => {
  throw new NotFoundError();
});
app.use(ErrorHandler);

export { app };
```

# Step final

1. postman api documentation
   `https://documenter.getpostman.com/view/14195540/VVBXvQaT`
