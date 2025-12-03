# Operating System Emulator 🧠💻

An interactive and visual **Operating System algorithms simulator** built with **React + TypeScript**, designed to help students understand core OS concepts through **animated visualization** rather than static theory.

The project currently focuses on **Page Replacement Algorithms**, a key memory management concept used in virtual memory systems, with real-time frame updates, hit/fault tracking, and historical timeline visualization.

> 🎯 Perfect for university OS labs, classroom demos, seminars, workshops, and self-learning.

---

## 📸 Features

### 🧾 Page Replacement Algorithm Visualizer

This tool simulates different **Page Replacement strategies** used by modern operating systems when a page fault occurs and memory frames are full.

Supported algorithms:

| Algorithm | Meaning | How it Works | Characteristics |
|-----------|---------|---------------|----------------|
| **FIFO (First In, First Out)** | Replaces the oldest loaded page | Tracks the order pages entered the memory | Simple but may cause *Belady’s anomaly* |
| **LRU (Least Recently Used)** | Replaces the page that has not been used for the longest time | Uses usage history | Generally performs better than FIFO |
| **Optimal (OPT or MIN)** | Replaces the page whose next use is farthest in the future | Requires future knowledge (benchmarking ideal performance) | Theoretical best, used for comparison only |

### 📍 What You Can Visualize

- Real-time **page-by-page simulation**
- **Page faults** vs **page hits**
- Highlighting current memory access
- Dynamic **frame table rendering**
- **History log** showing which page was replaced at every step
- Fully adjustable:
  - Page sequence
  - Number of frames
  - Speed of simulation
  - Manual play / Step / Run All

---

## 🧠 Why Page Replacement?

When a process requests a page that is not in physical memory, a **page fault** occurs.  
The OS must choose an existing page to **evict** to make space.  
Better page replacement decisions = fewer faults = better performance.

This tool **visually demonstrates how different algorithms make decisions**.

---

## 🛠 Tech Stack

| Technology | Description |
|------------|------------|
| ⚛️ **React** | UI rendering & state management |
| 🧾 **TypeScript** | Type safety & cleaner architecture |
| ⚡ **Vite** | Next-gen fast build tool |
| 🎨 **Tailwind CSS** | Modern utility-first styling |
| 🧩 **shadcn/ui** | UI components library |
| 🌐 **React Router** | Page navigation |
| 🧠 Custom Hooks | Simulation core logic |

---

```bash
git clone https://github.com/jayanthoffl/operating-system-emulator.git
cd operating-system-emulator

