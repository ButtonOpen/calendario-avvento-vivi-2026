
var numSelected = null;
var tileSelected = null;

var errors = "​";

var board = [
    "-67481592",
    "529637418",
    "814529673",
    "678914325",
    "293865147",
    "145372986",
    "956248731",
    "732196854",
    "481753269",
]

    /* "3-----5--",
    "-2---7--8",
    "81---9-7-",
    "6-8--4---",
    "2-3---1-7",
    "---3--9-6",
    "-5-2---31",
    "7--1---5-",
    "--1-----9", */

var solution = [
    
    "367481592",
    "529637418",
    "814529673",
    "678914325",
    "293865147",
    "145372986",
    "956248731",
    "732196854",
    "481753269",
]

window.onload = function() {
    setGame();
}

function setGame() {
    // Digits 1-9
    checkCompletamento();
    for (let i = 1; i <= 9; i++) {
        //<div id="1" class="number">1</div>
        let number = document.createElement("div");
        number.id = i
        number.innerText = i;
        number.addEventListener("click", selectNumber);
        number.classList.add("number");
        document.getElementById("digits").appendChild(number);
    }

    // Board 9x9
    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            let tile = document.createElement("div");
            tile.id = r.toString() + "-" + c.toString();
            if (board[r][c] != "-") {
                tile.innerText = board[r][c];
                tile.classList.add("tile-start");
            }
            if (r == 2 || r == 5) {
                tile.classList.add("horizontal-line");
            }
            if (c == 2 || c == 5) {
                tile.classList.add("vertical-line");
            }
            tile.addEventListener("click", selectTile);
            tile.classList.add("tile");
            document.getElementById("board").append(tile);
        }
    }
}

function selectNumber(){
    if (numSelected != null) {
        numSelected.classList.remove("number-selected");
    }
    numSelected = this;
    numSelected.classList.add("number-selected");
}


function selectTile() {
    if (numSelected) {
        if (this.innerText != "") {
            return;
        }

        // "0-0" "0-1" .. "3-1"
        let coords = this.id.split("-"); //["0", "0"]
        let r = parseInt(coords[0]);
        let c = parseInt(coords[1]);

        if (solution[r][c] == numSelected.id) {
            errors = "​";
            document.getElementById("errors").innerText = errors;
            this.innerText = numSelected.id;
            board[r] = board[r].split('');
            board[r][c] = numSelected.id;
            board[r] = board[r].join('')
            cella = this;
            cella.classList.add("tile-answer")
            checkCompletamento();
        }
        else {
            errors = "Errore!";
            document.getElementById("errors").innerText = errors;
        }
    }
}


function checkCompletamento(){
    if (JSON.stringify(solution) === JSON.stringify(board)) {
        // Get the modal
        var modal = document.getElementById("myModal");

        // Get the button that opens the modal
        var btn = document.getElementById("myBtn");

        // Get the <span> element that closes the modal
        var span = document.getElementsByClassName("close")[0];

        var frSeg = document.getElementById("fraseSegreta");

        // When the user clicks on the button, open the modal
        btn.onclick = function() {
        modal.style.display = "block";
        }

        // When the user clicks on <span> (x), close the modal
        span.onclick = function() {
        modal.style.display = "none";
        }

        // When the user clicks anywhere outside of the modal, close it
        window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
            }

        document.querySelector('#myBtn').innerHTML = 'COMPLETATO';
        btn.classList.remove("button");
        btn.classList.add("button-completato");
    }
    else {
        return false
    }
}
