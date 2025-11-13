
// Para hidden sa menu button
let isClicked = false;
document.querySelector(".js-menu-nav-btn")
    .addEventListener('click', ()=>{
        const nav_bar = document.querySelector(".nav-links");

        if (!isClicked)
        {
            nav_bar.classList.add("show-navbar");
            isClicked = true;
        } else {
            nav_bar.classList.remove("show-navbar");
            isClicked = false;
        }
    });

// Para sa mga showing animation
const right_observer = new IntersectionObserver((entries)=>{
    entries.forEach((entry)=>{
        if (entry.isIntersecting)
        {
            entry.target.classList.add("show-right");
        }
        else
        {
            entry.target.classList.remove("show-right");
        }
    });
});

const left_observer = new IntersectionObserver((entries)=>{
    entries.forEach((entry)=>{
        if (entry.isIntersecting)
        {
            entry.target.classList.add("show-left");
        }
        else
        {
            entry.target.classList.remove("show-left");
        }
    });
});

const top_observer = new IntersectionObserver((entries)=>{
    entries.forEach((entry)=>{
        if (entry.isIntersecting)
        {
            entry.target.classList.add("show-top");
        }
        else
        {
            entry.target.classList.remove("show-top");
        }
    });
});

const bottom_observer = new IntersectionObserver((entries)=>{
    entries.forEach((entry)=>{
        if (entry.isIntersecting)
        {
            entry.target.classList.add("show-bottom");
        }
        else
        {
            entry.target.classList.remove("show-bottom");
        }
    });
});

const hidden_left = new IntersectionObserver((entries)=>{
    entries.forEach((entry)=>{
        if (entry.target.classList.contains("hidden-left-1"))
        {
            if (entry.isIntersecting)
            {
                entry.target.classList.add("show-left-1");
            }
            else
            {
                entry.target.classList.remove("show-left-1");
            }
        }
        else if (entry.target.classList.contains("hidden-left-2"))
        {
            if (entry.isIntersecting)
            {
                entry.target.classList.add("show-left-2");
            }
            else
            {
                entry.target.classList.remove("show-left-2");
            }
        }
        else if (entry.target.classList.contains("hidden-left-3"))
        {
            if (entry.isIntersecting)
            {
                entry.target.classList.add("show-left-3");
            }
            else
            {
                entry.target.classList.remove("show-left-3");
            }
        }
    })
});

const hidden_right_elements = document.querySelectorAll(".hidden-right");
const hidden_left_elements  = document.querySelectorAll(".hidden-left");
const hidden_top_elements  = document.querySelectorAll(".hidden-top");
const hidden_bottom_elements  = document.querySelectorAll(".hidden-bottom");
const hidden_left_1 = document.querySelector(".hidden-left-1");
const hidden_left_2 = document.querySelector(".hidden-left-2");
const hidden_left_3 = document.querySelector(".hidden-left-3");

hidden_right_elements.forEach((el)=>right_observer.observe(el));
hidden_left_elements.forEach((el)=>left_observer.observe(el));
hidden_top_elements.forEach((el)=>top_observer.observe(el));
hidden_bottom_elements.forEach((el)=>bottom_observer.observe(el));
hidden_left.observe(hidden_left_1);
hidden_left.observe(hidden_left_2);
hidden_left.observe(hidden_left_3);

window.addEventListener("resize", () => {
  hidden_right_elements.forEach((el)=> right_observer.observe(el));
  hidden_left_elements.forEach((el)=> left_observer.observe(el));
});



function profile()
{
    const name = document.querySelector(".js-name");
    const email = document.querySelector(".js-email");
    const profile_container = document.querySelector(".profile");

    fetch("./database/account-data.php")
        .then(response => response.json())
        .then(data => {
            
            if (data.logged_in)
            {
                name.innerText = `Username: ${data.user.name}`;
                email.innerText = `Email: ${data.user.email}`;
            } else {
                profile_container.innerHTML = `
                                                <center>
                                                <h2>You're not logged in!</h2>
                                                <p><a href="./login.php">Log in</a> or <a href="signup.html">Sign up</a></p>
                                                </center>
                                                <button class="js-profile-close-btn close-btn">Close</button>
                                            `;

                const close_acc_btn = document.querySelector(".js-profile-close-btn");
                close_acc_btn.addEventListener('click', ()=>{
                    remove_account_box();
                });
            }
        })
}



const account_btn = document.querySelector(".js-account-btn");


function account_box()
{
    const header = document.querySelector("header");

    const account_profile = `
                                <div class="profile">
                                    <div>
                                        <h4>Account</h4>
                                        <p class="js-name">Name: </p>
                                        <p class="js-email">Email: </p>
                                    </div>
                                    <button class="js-logout logout-btn">Log out</button>
                                    <button class="js-profile-close-btn close-btn">Close</button>
                                </div>
                            `;

    header.insertAdjacentHTML('beforeend', account_profile);

    const close_acc_btn = document.querySelector(".js-profile-close-btn");
    close_acc_btn.addEventListener('click', ()=>{
        remove_account_box();
    });

    document.querySelector(".js-logout")
        .addEventListener('click',()=>{
            fetch("php-scripts/logout.php")
                .then(()=>{
                    window.location.href = "index.php";
                })
                .catch(error=>console.error("Log failed: ", error));
        });
}

function remove_account_box()
{
    const box = document.querySelector(".profile");

    box.remove();
}

function account_profile_btns()
{
    account_btn.addEventListener('click', ()=>{
        account_box();
        profile();
    });
}

account_profile_btns();