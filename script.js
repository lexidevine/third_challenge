// 🎯 High-Low Number Guessing Game Starter
// You will use prompt(), alert(), and confirm() to make an interactive guessing game!
function playHighLowGame() {
  // Welcome message
    window.alert("🎮 Welcome to the High-Low Number Guessing Game!");
    window.alert("My big computer brain is thinking of a number between 1 and 100...");

  // Creates a random number between 1 and 100 and stores it in a variable called targetNumber
    const targetNumber = Math.floor(Math.random() * 100) + 1;

  // Creates a variable to track how many guesses the player has made and limits it to 10 attempts
    let attempts = 10;

  // Creates a variable to store the player's current guess
    let guess = null;

  // TODO: Create a loop that keeps asking the player for a guess until they guess correctly
  // Use window.prompt() to ask for a number
    while (guess !== targetNumber && attempts > 0) {
      guess = parseInt(window.prompt("Your psychic powers are saying:"));
      if (isNaN(guess)) {
        window.alert("Mama that's not a number! One more time...");
        continue;
      }
      if (guess === targetNumber) {
        window.alert(`🎉 Okay rockstar! You guessed the number in ${10 - attempts + 1} attempts.`);
        if (window.confirm("Anotha one? #djkhaled")) {
          playHighLowGame();
        } else {
          window.alert("Thanks for playing!");
        }
        return;
      } else if (Math.abs(guess - targetNumber) <= 5) {
        window.alert("Diva you are so close I could scream...");
      } else if (guess > targetNumber) {
        window.alert("Diva you're overshooting!");
      } else if (guess < targetNumber) {
        window.alert("Diva you're thinking too small!");
      }
      attempts--;
    }
    // If out of attempts and not guessed correctly
    if (guess !== targetNumber) {
      window.alert("Whoops! Luck was not on your side today! The number was " + targetNumber);
    } 
    if (window.confirm("Anotha one? #djkhaled")) {
      playHighLowGame();
    } else {
        window.alert('Curtain call!\n' +
          'See ya next time, playa!');
    }

    // Final Stats Summary
  }

  // 🚀 Call the function to start the game
  playHighLowGame();