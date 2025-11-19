# React Quiz App

A simple and interactive **Quiz Application** built with **React** and **Tailwind CSS**.

---

## 🚀 Features

- Multiple-choice quiz format  
- Instant feedback (color-coded: green for correct, red for wrong)  
- Auto-advance to the next question after a delay  
- Keeps track of score  
- Final results screen with restart option  
- Responsive UI (thanks to Tailwind CSS)

---

## 💡 How It Works

1. **App Component**  
   - Tracks: current question index, selected answer, score, whether quiz is finished, and whether feedback is showing  
   - When a user selects an answer:  
     - Show feedback  
     - If correct, increment score  
     - After a short delay (1.2s), move to the next question or finish the quiz  

2. **QuestionCard Component**  
   - Displays the question text and options  
   - Highlights options:  
     - **Green** for the correct answer  
     - **Red** for a wrong selected answer  
     - **Gray** for other options once feedback is shown  

---

## 📂 Project Structure


