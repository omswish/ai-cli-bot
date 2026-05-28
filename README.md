# Day 3: Indian Geography QA CLI Bot

A simple Node.js command line tool designed to teach interns the basics of Retrieval-Augmented Generation (RAG) using a local database of 10,000 Indian geography facts. It functions in a hybrid mode, using the Google Gemini API when available, or a local keyword-search index engine otherwise.

---

## Prerequisites
*   Node.js (v18 or higher recommended)
*   Google Gemini API Key (Optional; fallback RAG mode operates key-free)

---

## Setup Instructions

1.  **Navigate** to the project directory:
    ```bash
    cd ai-cli-bot
    ```

2.  **Install the dependencies** listed in `package.json`:
    ```bash
    npm install
    ```

3.  **Configure environment secrets (Optional)**:
    *   Duplicate `.env.example` and rename it to `.env`:
        ```bash
        cp .env.example .env
        ```
    *   Open `.env` and paste your Google Gemini API key:
        ```env
        GEMINI_API_KEY=your_actual_key_here
        ```

4.  **Generate or inspect the Knowledge Base**:
    *   Inspect `knowledge.txt`. This file contains exactly 10,000 generated facts about Indian states, districts, rivers, mountains, national parks, and coordinates.

---

## Running the Bot

Start the CLI program by running:
```bash
npm start
```
or:
```bash
node bot.js
```

### Confident Test Questions to Ask the Bot:

1.  **Question**: `What is the capital city of Bihar?`
    *   *Answer*: The capital city of the state of Bihar is Patna.
2.  **Question**: `What is the primary language spoken in Kerala?`
    *   *Answer*: The primary language spoken in Kerala is Malayalam.
3.  **Question**: `What is the length of the Ganges river?`
    *   *Answer*: The river Ganges has a total length of 2525 kilometers.
4.  **Question**: `What is the origin of the Yamuna river?`
    *   *Answer*: The origin source of the Yamuna river is the Yamunotri Glacier.
5.  **Question**: `What is the elevation of Doddabetta peak?`
    *   *Answer*: The elevation of Doddabetta peak is 2637 meters above sea level.
6.  **Question**: `Where is Kaziranga National Park located?`
    *   *Answer*: Kaziranga National Park is located in the state of Assam.
7.  **Question**: `What is the key fauna protected in Gir Forest National Park?`
    *   *Answer*: The key fauna species protected in Gir Forest National Park is the Asiatic Lion.
8.  **Question**: `Which state is the district of Visakhapatnam located in?`
    *   *Answer*: The district of Visakhapatnam is located in the state of Andhra Pradesh.
9.  **Question**: `What is the geographical area of Rajasthan?`
    *   *Answer*: The geographical land area of Rajasthan is 342239 square kilometers.
10. **Question**: `What are the coordinates of Bengaluru?`
    *   *Answer*: Coordinates check for Bengaluru displays location 12.9716 N, 77.5946 E.

