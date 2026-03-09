# Personal Finance Snapshot

This is a simple personal finance tracker built as part of a frontend developer evaluation. The goal was to deliver a polished, easy-to-use interface for visualizing monthly income and expenses with minimal features and no backend.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Design choices and rationale](#design-choices-and-rationale)
  - [What I'd improve with more time](#what-id-improve-with-more-time)
  - [Challenges faced](#challenges-faced)
  - [Time spent](#time-spent)
- [Setting Up](#setting-up)
- [Author](#author)

## Overview

### The challenge

Build a polished, easy-to-use personal finance tracker with no backend that allows users to:

- Add transactions (amount, category, description, date)
- View monthly income and expenses in summary cards and a chart
- Browse transactions on a calendar view
- Set budget limits per category and see over/under status
- Persist data across sessions using `localStorage`

### Screenshot

![Desktop view ](./screenshots/top.png)

###

![Desktop view](./screenshots/bottom.png)


### Links

- Live Site URL: (https://fin-app-andemosa.vercel.app/)


## My process

### Built with

- TypeScript
- [React.js](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- Custom hooks (`useLocalStorage`, `useMediaQuery`)

### Design choices and rationale

- **React with TypeScript**: preferred stack for type safety and familiarity.
- **Vite** for fast dev feedback and a minimal build setup.
- **Local state + custom hooks** (`useLocalStorage`, `useMediaQuery`) keep logic modular and testable.
- **Tailwind CSS** for utility-driven styling and quick layout adjustments.
- **Visualization**: used a simple `ExpenseChart` component to render spending in a bar chart, making numbers more engaging.
- **UX Focus**: transaction form is a modal with validations, and category selections use a custom options field for clarity.

### What I'd improve with more time

- Allow for addition of new categories.
- Implement more sophisticated charting (e.g. bar chart or trend lines).
- Clean up and extract some logic into a state management solution (e.g. Zustand) if the app grows.

### Challenges faced

- Deciding on a simple data structure for transactions and budgets that could evolve later.
- Keeping the UI simple while still providing enough feedback on budget status.

### Time spent

Approximately 6 hours working through components, styling, and persistence logic.

## Setting Up

This guide will walk you through the process of setting up the Personal Finance Snapshot on your local machine.

### Prerequisites

Before you begin, ensure you have Node.js installed on your system.

### Installation

1. Clone or download the repository to your local machine.

2. Navigate to the project directory and install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The application should now be running on `http://localhost:5173` — verify this in your command line terminal.

> This project is a demonstration of design thinking, clean code, and a pragmatic approach to feature set. Feel free to explore the code under `src/`.

## Author

- [@andemosa](https://andemosa.tech)
- Twitter - [@andemosa](https://www.twitter.com/andemosa)