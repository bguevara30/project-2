$(function() { // Makes sure that your function is called once all the DOM elements of the page are ready to be used.
    
    // Called function to update the name, happiness, and weight of our pet in our HTML
    checkAndUpdatePetInfoInHtml();
  
    // When each button is clicked, it will "call" function for that button (functions are below)
    $('.treat-button').click(clickedTreatButton);
    $('.play-button').click(clickedPlayButton);
    $('.exercise-button').click(clickedExerciseButton);
    $('.get-rest').click(clickedGetRest);
    
    /* 
      1st Unique JQuery method
      If the user double clicks on the image element, the pet will receive scratches which will improve happiness
    */
    $('.pet-image').dblclick(function() {
        pet_info.happiness += 10;
        
        // Fading in and out messages to show responses when the function is called
            $('.pet-caption').fadeOut(400, function() {
              $(this).text("That feels nice.").fadeIn(300);
            });

        // Creates a new audio object that takes the petting.mp3 file
          var pettingSound = new Audio("sounds/petting.mp3");
          // Plays the sound to the user
            pettingSound.play();
          checkAndUpdatePetInfoInHtml();
    });

  })

    // Add a variable "pet_info" equal to a object with the name (string), weight (number), and happiness (number) of your pet
    var pet_info = {name:"Lexie", weight: 10, happiness:50, rest: 100};

    // 2nd JQuery method "outerWidth" used
    // Takes the images width size and creates a new object to set that as the baseWidth for the pet
    var basePetWidth = $('.pet-image').outerWidth();
    
    function clickedTreatButton() {
      // Increase pet happiness
      pet_info.happiness += 5;
      // Increase pet weight
      pet_info.weight += 1;

      // Fading in and out messages to show responses when the function is called
      $('.pet-caption').fadeOut(400, function() {
        $(this).text("I want more treats!").fadeIn(300);
        });

      // Creates a new audio object that takes the eat.mp3 file
        var eatSound = new Audio("sounds/eat.mp3");
          // Plays the sound to the user
          eatSound.play();
        checkAndUpdatePetInfoInHtml();
    }
    
    function clickedPlayButton() {
      // Increase pet happiness
      pet_info.happiness += 5;
      // Decrease pet weight
      pet_info.weight -= 1;
      // Decreases rest
      pet_info.rest -= 10;

      // Fading in and out messages to show responses when the function is called
      $('.pet-caption').fadeOut(400, function() {
        $(this).text("Let's play some more!").fadeIn(300);
        });

      // Creates a new audio object that takes the play.mp3 file
      var playNoise = new Audio("sounds/play.mp3");
        // Plays the sound to the user
        playNoise.play();
      checkAndUpdatePetInfoInHtml();
    }
    
    function clickedExerciseButton() {
      // Decrease pet happiness
      pet_info.happiness -= 10;
      // Decrease pet weight
      pet_info.weight -= 2;
      // Decrease Energy
      pet_info.rest -= 25;

      // Fading in and out messages to show responses when the function is called
      $('.pet-caption').fadeOut(400, function() {
        $(this).text("I don't want to excercise...").fadeIn(300);
        });
      
      // Creates a new audio object that takes the exercise.mp3 file
      var exerciseSound = new Audio("sounds/exercise.mp3");
        // Plays the sound to the user
        exerciseSound.play();
      checkAndUpdatePetInfoInHtml();
    }

    function clickedGetRest() {
      // Increases the pet's resting value
      pet_info.rest += 50;
      // Decreases happiness value
      pet_info.happiness -= 10;
      // Increases the pet's weight
      pet_info.weight += 1;

      // Fading in and out messages to show responses when the function is called
      $('.pet-caption').fadeOut(400, function() {
        $(this).text("I wanna go play...").fadeIn(300);
        });

      // Creates a new audio object that takes the sleeping.mp3 file
      var sleepSound = new Audio("sounds/sleeping.mp3");
        // Plays the sound to the user
        sleepSound.play();
      checkAndUpdatePetInfoInHtml();
    }
  
    function checkAndUpdatePetInfoInHtml() {
      checkWeightAndHappinessBeforeUpdating();  
      updatePetInfoInHtml();
    }
    
    function checkWeightAndHappinessBeforeUpdating() {
  
  // Checks if the weight goes below one, then it resets back to 1
  if (pet_info.weight < 1) pet_info.weight = 1;

  // Checks if the happiness goes below 0, then it resets back to 0
  if (pet_info.happiness < 0) pet_info.happiness = 0;

  // Checks if the rest is over 100, then it resets back to 100
  if (pet_info.rest > 100) pet_info.rest = 100;

  // Checks if the rest if under 100, then it resets back to 0
  if (pet_info.rest < 0) pet_info.rest = 0;

  // The baseline status message for the pet
  var message = "Im ready for anything!"

  // A series of if statements checking for the current status of the dogs, going through
  // multiple conditions and displaying the status accordingly

  // Pet status when weight is 1, and rest is at 0 and displays a status accordingly
  if (pet_info.weight == 1 && pet_info.rest == 0) {
    message = "I feel so weak and tired...";
  } 

  // Pet status when weight is over 19 and displays a status accordingly
  else if (pet_info.weight > 19) {
    message = "I feel so fat...";
  } 

  // Pet status when happiness is 0, and displays a status accordingly
  else if (pet_info.happiness === 0) {
    message = "I'm so sad...";
  } 

  // Pet status when rest is 0, and displays a status accordingly
  else if (pet_info.rest === 0) {
    message = "I'm so tired...";
  } 

  // When optimal conditions are met, happiness over 100, fully rested, and optimal weight, the status displays a message accordingly.
  else if (pet_info.happiness > 100 && pet_info.rest === 100 && pet_info.weight > 1 && pet_info.weight < 20) {
    message = "I feel amazing!";
  }

  // Outputs the message after going through the if statements
  $('.pet-message').text(message);
}
    
    // Updates your HTML with the current values in your pet_info object
    function updatePetInfoInHtml() {
      $('.name').text(pet_info['name']);
      $('.weight').text(pet_info['weight']);
      $('.happiness').text(pet_info['happiness']);
      $('.rest').text(pet_info['rest']);

        // Creates a new object newSize to set new sizes depending on the image size and the pet size
        var newSize = basePetWidth + pet_info.weight * 5;

        // Conditionals to make sure the image does not get too big or too small
        if (newSize < basePetWidth) newSize = basePetWidth;         
        if (newSize > basePetWidth + 200) newSize = basePetWidth + 200;

        // Animate pet image resizing and finishing if the animation has not finished when another activity is clicked
        $('.pet-image').finish().animate({ width: newSize, height: newSize }, 200);

    }
  