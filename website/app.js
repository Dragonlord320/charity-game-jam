const menu = document.querySelector('#mobile-menu')
const menuLinks = document.querySelector('.navbar__menu')
menu.addEventListener('click', function () {
    menu.classList.toggle('is-active');
    menuLinks.classList.toggle('active');
});
const registrationForm = document.querySelector('#registration-form');
if (registrationForm) {
    const message = document.querySelector('#form-message');
    const registrationCount = document.querySelector('#registration-count');
    const clearButton = document.querySelector('#clear-registrations');
    let registrations = [];
    try {
        registrations = JSON.parse(
            localStorage.getItem('registrations')
        ) || [];
    } catch (error) {
        message.textContent = 'Unable to load saved registrations.';
    }
    const searchInput = document.querySelector('#registration-search');
const experienceFilter = document.querySelector('#experience-filter');
const registrationList = document.querySelector('#registration-list');
function updateCount() {
    registrationCount.textContent = registrations.length;
    displayRegistrations();
}
function displayRegistrations() {
    registrationList.textContent = '';
    const search = searchInput.value.toLowerCase().trim();
    const filter = experienceFilter.value;
    let matches = 0;
    registrations.forEach(function (registration, index) {
        const nameMatches =
            registration.name.toLowerCase().includes(search);
        const experienceMatches =
            filter === 'all' || registration.experience === filter;
        if (nameMatches && experienceMatches) {
            matches++;
            const row = document.createElement('div');
            row.className = 'registration__record';
            const details = document.createElement('p');
            details.textContent =
                registration.name + ' - ' + registration.experience;
            const deleteButton = document.createElement('button');
            deleteButton.textContent = 'Delete';
            deleteButton.className = 'registration__delete';
            deleteButton.type = 'button';
            deleteButton.addEventListener('click', function () {
                deleteRegistration(index);
            });
            row.appendChild(details);
            row.appendChild(deleteButton);
            registrationList.appendChild(row);
        }
    });
    if (matches === 0) {
        registrationList.textContent =
            'No matching registrations found.';
    }
}
function deleteRegistration(index) {
    const updatedRegistrations = registrations.filter(
        function (registration, recordIndex) {
            return recordIndex !== index;
        }
    );
    try {
        localStorage.setItem(
            'registrations',
            JSON.stringify(updatedRegistrations)
        );
        registrations = updatedRegistrations;
        updateCount();
        message.textContent = 'Registration deleted.';
        message.style.color = '#38d9ca';
    } catch (error) {
        message.textContent = 'Unable to delete registration.';
        message.style.color = '#ff7070';
    }
}
searchInput.addEventListener('input', displayRegistrations);
experienceFilter.addEventListener('change', displayRegistrations);
updateCount();
    registrationForm.addEventListener('submit', function (event) {
        event.preventDefault();
        const name = document.querySelector('#name').value.trim();
        const email = document.querySelector('#email').value.trim();
        const experience = document.querySelector('#experience').value;
        if (name === '' || email === '' || experience === '') {
            message.textContent = 'Please complete all fields.';
            message.style.color = '#ff7070';
            return;
        }
        const registration = {
            name: name,
            experience: experience
        };
        registrations.push(registration);
        try {
            localStorage.setItem(
                'registrations',
                JSON.stringify(registrations)
            );
        } catch (error) {
            registrations.pop();
            message.textContent = 'Unable to save registration.';
            message.style.color = '#ff7070';
            return;
        }
        updateCount();
        message.textContent =
            'Thank you, ' + name + '! Demo registration saved.';
        message.style.color = '#38d9ca';
        registrationForm.reset();
    });
    clearButton.addEventListener('click', function () {
        try {
            localStorage.removeItem('registrations');
            registrations = [];
            updateCount();
            message.textContent = 'Demo registrations cleared.';
            message.style.color = '#38d9ca';
        } catch (error) {
            message.textContent = 'Unable to clear registrations.';
            message.style.color = '#ff7070';
        }
    });
}
const countdown = document.querySelector('.countdown');
if (countdown) {
    const eventDate = new Date(
        '2027-08-26T09:00:00+01:00'
    ).getTime();
    function updateCountdown() {
        const now = Date.now();
        const remaining = Math.max(0, eventDate - now);
        const days = Math.floor(
            remaining / (1000 * 60 * 60 * 24)
        );
        const hours = Math.floor(
            (remaining / (1000 * 60 * 60)) % 24
        );
        const minutes = Math.floor(
            (remaining / (1000 * 60)) % 60
        );
        const seconds = Math.floor(
            (remaining / 1000) % 60
        );
        document.querySelector('#days').textContent =
            String(days).padStart(2, '0');
        document.querySelector('#hours').textContent =
            String(hours).padStart(2, '0');
        document.querySelector('#minutes').textContent =
            String(minutes).padStart(2, '0');
        document.querySelector('#seconds').textContent =
            String(seconds).padStart(2, '0');
        if (remaining === 0) {
            document.querySelector('#countdown-message')
                .textContent = 'Demo countdown complete!';
        }
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);
}
const currentPage = window.location.pathname
    .split('/')
    .pop() || 'index.html';
const navigationLinks = document.querySelectorAll(
    '.navbar__menu a'
);
navigationLinks.forEach(function (link) {
    const linkPage = new URL(link.href)
        .pathname.split('/').pop();
    if (linkPage === currentPage) {
        link.classList.add('current-page');
        link.setAttribute('aria-current', 'page');
    }
});