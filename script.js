let events = [];

    let form = document.getElementById('event-form');
    let titleInput = document.getElementById('ev-title');
    let dateInput = document.getElementById('ev-date');
    let catInput = document.getElementById('ev-cat');
    let descInput = document.getElementById('ev-desc');
    let eventList = document.getElementById('event-list');
    let sampleBtn = document.getElementById('sample-btn');
    let clearBtn = document.getElementById('clear-btn');
    let keyInput = document.getElementById('key-input');
    let keyName = document.getElementById('key-name');

    function showEvents() {
      eventList.innerHTML = '';
      
      if (events.length === 0) {
        eventList.innerHTML = '<div class="empty">No events yet</div>';
        return;
      }

      for (let i = 0; i < events.length; i++) {
        let event = events[i];
        let eventDiv = document.createElement('div');
        eventDiv.className = 'event-item';
        
        let eventInfo = document.createElement('div');
        eventInfo.innerHTML = '<strong>' + event.title + '</strong><br>' + event.date + ' - ' + event.cat + '<br><em>' + event.desc + '</em>';
        
        let deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'Delete';
        deleteBtn.onclick = function() {
          events.splice(i, 1);
          showEvents();
        };
        
        eventDiv.appendChild(eventInfo);
        eventDiv.appendChild(deleteBtn);
        eventList.appendChild(eventDiv);
      }
    }

    form.onsubmit = function(e) {
      e.preventDefault();
      
      let newEvent = {
        title: titleInput.value,
        date: dateInput.value,
        cat: catInput.value,
        desc: descInput.value
      };
      
      events.push(newEvent);
      showEvents();
      form.reset();
    };

    sampleBtn.onclick = function() {
      events = [
        { title: 'Team Meeting', date: '2026-02-25', cat: 'Work', desc: 'Meeting with team' },
        { title: 'Birthday', date: '2026-03-15', cat: 'Social', desc: 'Birthday party' }
      ];
      showEvents();
    };

    clearBtn.onclick = function() {
      events = [];
      showEvents();
    };

    keyInput.addEventListener('keydown', function(e) {
      keyName.textContent = e.key;
    });