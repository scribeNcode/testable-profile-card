 
      
        //  Updates the epoch time in milliseconds.
        
        function updateTime() {
            const timeDisplay = document.querySelector('[data-testid="test-user-time"]');
            if (timeDisplay) {
                timeDisplay.textContent = Date.now();
            }
        }

        // Initialize and update every second
        updateTime();
        setInterval(updateTime, 1000);
    