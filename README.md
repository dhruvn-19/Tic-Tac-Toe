# Tic Tac Toe: Vanishing Mode
![Game screenshot](screenshot.png)

A neon, glass-style Tic Tac Toe built with plain HTML, CSS and JavaScript. Each player can keep only **3 marks** on the board, so the game never ends in a full-board draw.

**Play it here:** https://dhruvn-19.github.io/Tic-Tac-Toe/

## Features

- Vanishing mode: your 4th mark removes your oldest one
- The mark that will vanish next is faded as a warning
- Custom player names
- Scoreboard that stays after a page refresh
- Sound effects and animations
- Board that shrinks to fit small screens

## How to play

1. Type both player names (optional).
2. Player X goes first, then players take turns.
3. Get 3 marks in a row, column or diagonal to win.
4. **Restart** clears the board. **Reset Scores** sets the scores to zero.

## Built with

- **HTML** for the structure
- **CSS** for the design (Grid, Flexbox, variables, animations)
- **JavaScript** for the game logic (arrays, events, `localStorage`, Web Audio API)

## Run it on your computer

Download the project files into one folder and open `index.html` in your browser.

## What I learned

- Storing the game state in an array
- Checking 8 winning lines
- Using a queue to remove the oldest move
- Saving data in the browser with `localStorage`

## Author

Made by **Dhruvn** ([GitHub](https://github.com/dhruvn-19))
