/* ==============  Página Sobre (fade-in genérico) ==========  */

(() => {
    const elements = document.querySelectorAll('.fade-in');
    if (!elements.length) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.2 });

    elements.forEach(el => observer.observe(el));
})();


/* =========  Página Álbuns  ==========  */

(() => {
    const overlay = document.getElementById('albums-overlay');
    const closeBtn = document.getElementById('albums-close');
    const modalTitle = document.getElementById('albums-modal-title');
    const modalYear = document.getElementById('albums-modal-year');
    const modalLabel = document.getElementById('albums-modal-label');
    const modalTracklist = document.getElementById('albums-modal-tracklist');
    const modalPlayer = document.getElementById('albums-modal-player');
    const albumButtons = document.querySelectorAll('.albums-btn');

    if (!overlay || !closeBtn || !modalTitle || !modalYear || !modalLabel || !modalTracklist || !modalPlayer || !albumButtons.length) {
        return; // não estamos na página de álbuns
    }

    const albumsData = {
        "for-the-kids": {
            title: "For The Kids",
            year: "2001",
            label: "Released by: Fueled by Ramen",
            spotify: null,
            tracks: [
                "Thinking Out Loud",
                "A Beautiful Day",
                "Food For Mic Skils",
                "Extra Extra",
                "Oh My God",
                "Crab Apple Kids",
                "Happy Little Trees",
                "How It Was",
                "Noah",
                "This Thing Called Life",
                "Eighty-Five",
                "Pig Latin",
                "Wejustfreestylin",
                "Hey Mina"
            ]
        },
        "papercut-chronicles": {
            title: "The Papercut Chronicles",
            year: "2005",
            label: "Released by: Fueled by Ramen",
            spotify: "https://open.spotify.com/intl-pt/album/4Ug3M4a8wAEebndVIF65fX",
            tracks: [
                "Za Intro",
                "Papercuts",
                "Petrified Life and The Twice Told Joke",
                "Make Out Club",
                "Taxi Driver",
                "So Long Friend",
                "Everyday's Forecast",
                "Pillmatic"
            ]
        },
        "as-cruel": {
            title: "As Cruel As School Children",
            year: "2006",
            label: "Released by: Fueled by Ramen",
            spotify: "https://open.spotify.com/intl-pt/album/7oudPjsM2U10YTaWOPRVxm",
            tracks: [
                "The Queen and I",
                "Shoot Down The Stars",
                "New Friend Request",
                "Clothes Off",
                "Sloppy Love Jingle, Pt.1",
                "Viva La White Girl",
                "7 Weeks",
                "It's Okay, But Just This Once",
                "Sloppy Love Jingle, Pt.2",
                "Biters Block",
                "Boys in Bands",
                "Scandalous Scholasties",
                "On My Own Time",
                "Cupid's Chokehold",
                "Sloppy Love Jingles, Pt.3"
            ]
        },
        "the-quilt": {
            title: "The Quilt",
            year: "2008",
            label: "Released by: Fueled by Ramen",
            spotify: "https://open.spotify.com/intl-pt/album/3a644SgpSaF6nV7Dyy1fqO",
            tracks: [
                "Guilty as Charged",
                "Drnk Txt Rmeo",
                "Peace Sign / Index Down",
                "Like Father, Like Son",
                "Blinded By The Sun",
                "Catch Me If You Can",
                "Cookie Jar",
                "Live a Little",
                "Don't Tell Me It's Over",
                "Live Forever",
                "Kissin' Ears",
                "Home",
                "No Place To Run",
                "Coming Clean"
            ]
        },
        "papercut-chronicles-2": {
            title: "The Papercut Chronicles II",
            year: "2011",
            label: "Released by: Fueled by Ramen",
            spotify: "https://open.spotify.com/intl-pt/album/2mumCpGmuE9iDeOvMx6XrB",
            tracks: [
                "Za Intro, Pt.2",
                "Martyrial Girl",
                "Life Goes On",
                "Stereo Hearts",
                "Solo Discotheque",
                "Holy Horseshit, Batman!",
                "Ass Back Home",
                "Nil-Nil Draw",
                "Lazarus, Ze Gitan",
                "The Fighter",
                "Kid Nothing and The Never-Ending Naked Nightmare"
            ]
        }
    };

    albumButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const key = btn.getAttribute('data-open');
            const album = albumsData[key];
            if (!album) return;

            modalTitle.textContent = album.title;
            modalYear.textContent = album.year;
            modalLabel.textContent = album.label;

            if (album.spotify) {
                modalPlayer.innerHTML = `
                    <iframe style="border-radius:12px"
                        src="${album.spotify.replace('/album/', '/embed/album/')}"
                        width="100%" height="152" frameborder="0" allowfullscreen=""
                        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture">
                    </iframe>
                `;
            } else {
                modalPlayer.innerHTML = `
                    <div class="albums-warning">
                        <i class="fa-solid fa-headphones"></i>
                        <span>Este álbum não está disponível no Spotify. As músicas podem ser encontradas no YouTube oficial da banda.</span>
                    </div>
                `;
            }

            modalTracklist.innerHTML = "";
            album.tracks.forEach((track, index) => {
                const li = document.createElement('li');
                li.textContent = (index + 1) + " - " + track;
                modalTracklist.appendChild(li);
            });

            overlay.classList.add('albums-overlay-visible');
        });
    });

    closeBtn.addEventListener('click', () => {
        overlay.classList.remove('albums-overlay-visible');
    });

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.classList.remove('albums-overlay-visible');
        }
    });

    const fadeEls = document.querySelectorAll('.albums-fade');
    if (fadeEls.length) {
        const obs = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) entry.target.classList.add('albums-fade-visible');
            });
        }, { threshold: 0.2 });

        fadeEls.forEach(el => obs.observe(el));
    }
})();


/* =========  Página Tour ============ */

(() => {
    const requestBtn = document.querySelector('.tour-request-btn');
    if (!requestBtn) return;

    requestBtn.addEventListener('click', () => {
        requestBtn.classList.add('tour-request-click');
        setTimeout(() => {
            requestBtn.classList.remove('tour-request-click');
        }, 200);

        window.location.href = 'contactos.html';
    });
})();


/* ==============  Página Contactos ============ */

(() => {
    const form = document.getElementById("contactForm");
    if (!form) return; // não estamos na página de contactos

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const nameField = document.getElementById("name");
        const emailField = document.getElementById("email");
        const ageField = document.getElementById("age");
        const cellphoneField = document.getElementById("cellphone");
        const subjectField = document.getElementById("subject");
        const messageField = document.getElementById("message");
        const success = document.getElementById("contact-success");

        document.querySelectorAll(".error-msg").forEach(el => el.remove());
        document.querySelectorAll(".input-error").forEach(el => el.classList.remove("input-error"));

        let formValid = true;

        function showError(field, message) {
            field.classList.add("input-error");
            const p = document.createElement("p");
            p.classList.add("error-msg");
            p.innerText = message;
            field.insertAdjacentElement("afterend", p);
            formValid = false;
        }

        const emailRegex = /^[a-zA-Z0-9._%+-]+@(gmail|hotmail|outlook|icloud|yahoo)\.com$/;
        const phoneRegex = /^(21|91|93|96)[0-9]{7}$/;

        if (nameField.value.trim() === "") {
            showError(nameField, "Name cannot be empty.");
        }

        if (!emailRegex.test(emailField.value.trim())) {
            showError(emailField, "Email must be valid and end with gmail/hotmail/outlook/icloud/yahoo.");
        }

        if (isNaN(parseInt(ageField.value)) || ageField.value < 15) {
            showError(ageField, "Minimum age is 15.");
        }

        if (!phoneRegex.test(cellphoneField.value.trim())) {
            showError(cellphoneField, "Phone must start with 21, 91, 93 or 96 and contain 9 digits.");
        }

        if (subjectField.value.trim() === "") {
            showError(subjectField, "Subject cannot be empty.");
        }

        if (messageField.value.trim().length < 10) {
            showError(messageField, "Message must contain at least 10 characters.");
        }

        if (messageField.value.trim().length > 500) {
            showError(messageField, "Message cannot exceed 500 characters.");
        }

        if (!formValid) return;

        success.style.opacity = "1";
        success.style.transform = "translateY(0)";

        setTimeout(() => {
            success.style.opacity = "0";
            success.style.transform = "translateY(10px)";
        }, 3000);

        form.reset();
    });
})();
