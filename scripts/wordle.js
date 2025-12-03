window.onload = function () {
    let board = document.getElementById('board');
    let guessButton = this.document.getElementById('guessButton');
    let guessInput = this.document.getElementById('guessInput');
    let newGameButton = this.document.getElementById('newGameButton');


    let statsDisplay = document.getElementById('statsDisplay');
    let stats = loadStats();
    updateStatsDisplay();

    function loadStats() {
        const storedStats = localStorage.getItem('wordleStats');
        if (storedStats) {
            return JSON.parse(storedStats);
        }
        return {
            played: 0,
            won: 0,
            currentStreak: 0,
            maxStreak: 0
        };
    }

    function saveStats() {
        localStorage.setItem('wordleStats', JSON.stringify(stats));
    }

    function updateStatsDisplay() {
        const winPercentage = stats.played > 0 
            ? Math.round((stats.won / stats.played) * 100) 
            : 0;

        statsDisplay.textContent = `Games Played: ${stats.played} | Win %: ${winPercentage}% | Current Streak: ${stats.currentStreak} | Max Streak: ${stats.maxStreak}`;
    }


    for (let i = 0; i < 6; i++) {
        let row = this.document.createElement('div');
        row.classList.add('row');
        board.append(row);

        for (let j = 0; j < 5; j++) {
            let cell = this.document.createElement('div');
            cell.classList.add('cell');
            cell.setAttribute('data-row', i);
            cell.setAttribute('data-column', j);
            row.append(cell);
        }
    }

    let words = ["llama", "apple"]; //"piano", "mouse", "house", "plant", "brain", "cloud", "beach", "fruit"];
    let word = words[Math.floor(Math.random() * words.length)];
    console.log(word); //am testat cu consolas

    let tries = 0;
    let gameOver = false;

    //when pressing enter we call the guessButton click event
    guessInput.addEventListener("keydown", function(event) 
    {
        if(event.key === "Enter") 
        {
            guessButton.click();
        }
    });

    guessButton.addEventListener('click', function () {
        if (gameOver == true)
        {
            alert("Game is already over");
            return;
        }

        if(guessInput.value.length != 5)
        {
            alert("Please enter a 5-letter word");
            return;
        }
        
        
        let guess = guessInput.value;
        
        for (let i = 0; i < 5; i++) 
        {
            let currentCell = document.querySelector(
                `[data-row="${tries}"][data-column="${i}"]`
            );
            let currentLetter = document.createTextNode(guess[i]);
            currentCell.append(currentLetter);

            currentCell.classList.add('flip');
            currentCell.style.animationDelay = `${i * 0.2}s`;

            currentCell.addEventListener('animationend', () => {
            if (guess[i] == word[i]) 
            {
                //green cell, letter on right position
                currentCell.classList.add('green');
            }
            else
            {
                if (word.indexOf(guess[i]) < 0)
                {
                    //red cell, letter not found
                    currentCell.classList.add('red');
                }
                else
                {
                    //yellow cell
                    currentCell.classList.add('yellow');
                }
            }
         });
        }
        if (word == guess)
        {
            alert("You won");
            gameOver = true;
            // guessButton.setAttribute('disabled', 'disabled');
            newGameButton.style.visibility = 'visible';
        };
        if (tries == 5)
        {
            alert("You lost - the correct word was: " + word);
            gameOver = true;
            newGameButton.style.visibility = 'visible';
        }

        tries++;
        guessInput.value = "";
    })

    newGameButton.addEventListener('click', function() 
    {
        //clear cells
        let cells=document.querySelectorAll('.cell');
        cells.forEach(cell => {
            cell.textContent = '';
            cell.classList.remove('green', 'yellow', 'red');
        });

        //we reset the variables and pick a new word
        tries = 0;
        gameOver = false;
        word = words[Math.floor(Math.random() * words.length)];
        console.log(word);

        newGameButton.style.visibility = 'hidden';
    });
}