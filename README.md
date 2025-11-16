# Dynamic Form Builder

## Overview

**Dynamic Form Builder** is a Angular 20+ application built with a zoneless change detection strategy that enables developers to create dynamic, data-driven forms from JSON files. This application provides reusable component for rendering diffrent types of form fields.

### Key Features

- **Dynamic Form Generation** - Create forms from JSON configuration
- **Multiple Field Types** - Text, Textarea, Date, Dropdown, Multiselect, Checkbox
- **Built-in Validation** - Pattern matching, required fields
- **Reactive Forms** - Powered by Angular Reactive Forms Module
- **Material Design** - Beautiful UI with Angular Material components
- **TailwindCss** - Tailwind CSS is a utility-first CSS framework 
- **Testing** - Karma & Jasmine

---

## Technology Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| Angular | 20+ | Frontend Framework |
| Angular Material | Latest | UI Components |
| Karma | Latest | Test Runner |
| Tailwind CSS | Latest | Styling |

---

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (latest LTS) - [Download](https://nodejs.org/)
- **Angular CLI** (v20+) - Install globally:
  ```
  npm install -g @angular/cli@latest
  ```
- **Install Dependancies**
 ```
 npm install
 ```
---

## Running the Application

### Development Server

Start the development server:

```
ng serve
```

**Access the application:**
- Open your browser and navigate to: `http://localhost:4200`

---

## Form Configuration (JSON Structure)

Create a JSON file structure as compatible with **IFormData** type and add it in the `public/` directory:

---

## Testing

### Run Unit Tests

Execute the test suite using Karma & Jasmine:

```
ng test
```
