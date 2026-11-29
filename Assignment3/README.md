# Assignment 3 – VISION

## Project Description

VISION is a smart wardrobe and fashion assistance website that helps users organize their clothing items and explore outfit ideas. The project was initially developed in Assignment 1 and enhanced in Assignment 2 with its main pages, styling, and website structure.

In Assignment 3, the existing VISION website was further developed using JavaScript DOM manipulation, array methods, and interactive event handling.

The main objective of this assignment was to make the website more dynamic and interactive. Clothing items are displayed dynamically, users can filter and sort their wardrobe, and interactive features allow users to view individual clothing details. Individual form-validation pages were also developed by each group member.

The website consists of three main sections:

- **Home:** Introduces VISION, displays colour combinations, explains how the website works, and provides access to its features.
- **My Wardrobe:** Displays clothing items organized into categories and provides filtering, sorting, and item-detail functionality.
- **New Insight:** Allows users to upload clothing images and enter information about new wardrobe items.

---

# Folder Structure

```text
Assignment3/
│
├── assets/
│   └── images/
│
├── bonuses/
│
├── formValidation/
│   ├── 021_Ashar.html
│   ├── 021_Ashar.css
│   ├── 021_Ashar.js
│   │
│   ├── 019_Mohsi.html
│   ├── 019_Mohsi.css
│   ├── 019_Mohsi.js
│   │
│   ├── 005_Umais.html
│   ├── 005_Umais.css
│   └── 005_Umais.js
│
├── pages/
│   ├── html/
│   │   ├── wardrobe.html
│   │   └── insight.html
│   │
│   ├── css/
│   │   ├── wardrobe.css
│   │   └── insight.css
│   │
│   └── js/
│       ├── shared.js
│       ├── wardrobe.js
│       └── insight.js
│
├── index.html
├── index.css
├── index.js
└── README.md
```

---

# Demo URLs

Each group member has their own GitHub repository and Vercel deployment, as required by the assignment.

| Roll No. | Name | Role | Vercel URL | GitHub URL |
|---|---|---|---|---|
| 04072413021 | Ashar Jabbar | Leader | https://wadcs324-one.vercel.app/ | https://github.com/Ashar-Jabbar/WAD-CS324-Project.git |
| 04072413019 | Mohsi Mujahid | Member | https://wad-green.vercel.app/ | https://github.com/mohsisyed/WAD-CS324.git |
| 04072413005 | Muhammad Umais | Member | https://wadcs324-phi.vercel.app/ | https://github.com/Umais005/WAD-CS324.git |

---

# Contributions

The Assignment 3 tasks were distributed among the three group members. Each member was responsible for implementing their assigned features and completing an individual form-validation page.

## 1. Ashar Jabbar

**Roll No.: 04072413021**

**Role: Group Leader**

Contributions:

- **Part 1 – Dynamic Content and DOM Manipulation:**
  - Implemented dynamic content generation using JavaScript arrays and objects.
  - Used DOM manipulation methods to generate website elements dynamically.
  - Implemented shared navigation and footer components.
  - Implemented lazy loading of images to improve page loading performance.
- **Part 3 – Individual Form Validation:**
  - Developed the New Wardrobe Item Registration form.
  - Implemented validation for item name, category, colour, season, clothing type, purchase price, and uploaded image.
  - Used regular expressions, form events, and DOM manipulation to display validation errors and success messages.

## 2. Mohsi Mujahid

**Roll No.: 04072413019**

**Role: Group Member**

Contributions:

- **Part 2.1 – Data Filtering:**
  - Implemented clothing category filtering using JavaScript's `filter()` method.
  - Added interactive category controls to display selected clothing categories.
  - Dynamically updated the displayed wardrobe items based on the selected category.
  - Implemented a fallback message when no matching items are available.

- **Part 2.2 – Data Sorting:**
  - Implemented alphabetical sorting of wardrobe items using JavaScript's `sort()` method.
  - Added sorting options for ascending (A–Z) and descending (Z–A) order.
  - Used custom comparator functions to arrange clothing items.

- **Part 3 – Individual Form Validation:**
  - Developed the Style Feedback Form.
  - Implemented client-side validation for the feedback form fields.
  - Used regular expressions, form events, and visual error messages.

## 3. Muhammad Umais

**Roll No.: 04072413005**

**Role: Group Member**

Contributions:

- **Part 2.3 – Event Delegation and Summary Calculation:**
  - Implemented event delegation by attaching event listeners to the parent container.
  - Used `event.target` and `dataset` attributes to identify selected clothing items.
  - Used JavaScript's `find()` method to locate the selected clothing item's object in the dataset.
  - Used JavaScript's `reduce()` method to calculate and display a dynamic summary metric.

- **Part 3 – Individual Form Validation:**
  - Developed the Personal Style Profile form.
  - Implemented validation for user information and fashion preferences.
  - Used regular expressions, form events, and DOM manipulation to provide validation feedback.

---

# Bonus Tasks

### Bonus 1: GitHub Open-Source Collaboration

**Group Leader:** Ashar Jabbar (04072413021)

**Repository URL:** https://github.com/Ashar-Jabbar/WAD-CS324-Project.git

This task demonstrates collaborative software development using GitHub. The group leader manages the central repository, while all team members contribute to the project through their assigned tasks. Each member submits their work through Pull Requests (PRs), allowing the group leader to review and merge the contributions into the main branch.

**Contributors and Pull Requests:**

| Contributor | Contribution Description | Pull Request Link |
|---|---|---|
| **Ashar Jabbar (04072413021)** | Implemented Part 1, including dynamic content rendering, DOM manipulation, and shared website components. Also developed the New Wardrobe Item Registration form with client-side validation. As group leader, managed the central repository and reviewed team contributions. |
| **Mohsi Mujahid (04072413019)** | Implemented Part 2.1 and Part 2.2, including clothing item filtering using the `filter()` method and sorting using the `sort()` method. Also developed the Style Feedback Form with form validation. | https://github.com/Ashar-Jabbar/WAD-CS324-Project/pull/6 , https://github.com/Ashar-Jabbar/WAD-CS324-Project/pull/5 , https://github.com/Ashar-Jabbar/WAD-CS324-Project/pull/4 |
| **Muhammad Umais (04072413005)** | Implemented Part 2.3, including event delegation and event handling to interact with dynamically generated content. Also developed the Personal Style Profile Form with form validation. | https://github.com/Ashar-Jabbar/WAD-CS324-Project/pull/3 |

**Pull Request Evidence:**

The links above provide access to each member's Pull Requests, showing their individual contributions and collaborative work on the project.


## Bonus 2: Persistent Navbar

Not implemented.

## Bonus 3: Individual Bonus Implementations

Not implemented.