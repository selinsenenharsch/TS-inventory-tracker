# TypeScript Inventory Tracker

A modular, object-oriented inventory tracker prototype built with TypeScript for managing physical and digital products, calculating applicable taxes, and demonstrating core OOP principles.

## Project Structure

```text
inventory-tracker/
├── src/
│   ├── models/
│   │   ├── Product.ts
│   │   ├── PhysicalProduct.ts
│   │   └── DigitalProduct.ts
│   ├── utils/
│   │   └── taxCalculator.ts
│   └── main.ts
├── package.json
└── tsconfig.json
```

---

### Critical Thinking Questions

#### 1. How does TypeScript enforce type safety in this object-oriented program?
TypeScript enforces type safety in this program through compile-time static type checking on classes, inheritance, collections, and type narrowing. By typing constructor parameters and methods (such as `sku: string`, `name: string`, `price: number`, and return types like `string` or `number`), TypeScript catches mismatched types before the code runs. Using inheritance (`PhysicalProduct` and `DigitalProduct` extending `Product`) together with a typed collection (such as `inventory`) ensures only valid product instances are stored and processed, while type guards like `instanceof` safely narrow a base or union type before accessing subclass-specific properties.

#### 2. How did inheritance reduce code duplication for `PhysicalProduct` and `DigitalProduct`?
Inheritance (`PhysicalProduct` and `DigitalProduct` extending `Product`) reduced code duplication by centralizing shared properties and behaviors in the base `Product` class. Instead of redefining fields like `sku`, `name`, and `price` or reimplementing common methods like `displayDetails()` and `getPriceWithTax()` in every product class, the subclasses inherit them automatically and only add their own specific properties (such as weight or file size) or specialized logic.

#### 3. What are the benefits of using encapsulation and access modifiers (`public`, `private`, `protected`) in this context?
In this product hierarchy, encapsulation and access modifiers (`public`, `private`, and `protected`) protect internal state and clarify boundaries between classes. Marking internal fields or helper calculations as `private` prevents external code from mutating state directly or bypassing validation, while `protected` allows subclasses (`PhysicalProduct` and `DigitalProduct`) to access or extend base behavior without exposing internal details publicly. Meanwhile, `public` members define the intentional, safe interface—such as reading display details or calculating prices with tax—so callers interact with clean methods and properties rather than raw internal state.

#### 4. If you had to add a new type of product (e.g., a `SubscriptionProduct`), how would polymorphism make this extension straightforward?
Polymorphism makes adding a new type like `SubscriptionProduct` straightforward because existing code can continue interacting with products through the shared `Product` contract rather than needing rewrites for every new type. By extending `Product` and overriding shared methods such as `displayDetails()` or `getPriceWithTax()` with subscription-specific behavior (like billing interval or recurring tax rules), `SubscriptionProduct` plugs directly into collections like `inventory` and shared helpers like `calculateTax`. Existing loops and callers only need minimal, targeted additions—such as a type guard (`instanceof SubscriptionProduct`) if a subscription-specific field needs to be displayed—without breaking existing product types.

---

### Challenges

* **Challenge 1 (`DiscountableProduct` interface)**
