
  function coin() {
      const randomnumber = Math.random();
      let computerchoice = '';
      if (randomnumber > 0 && randomnumber < 0.5) {
        computerchoice = 'HEADS';
      }
      else if (randomnumber >= 0.5 && randomnumber <= 1) {
        computerchoice = 'TAILS';
      }
      document.querySelector('.coin').innerHTML = `${computerchoice}`
    }

    // function selectPlayer(choice) {
    //   document.querySelector('.p').innerHTML = choice;
      
    // }