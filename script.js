
$(function () {

    // =====================================
    // 1. DARK / LIGHT MODE
    // =====================================

    function setTheme(dark) {
        $("body").toggleClass("dark", dark);
        $("#theme").text(dark ? "Light mode" : "Dark mode");
    }

    let saved = true;

    try {
        saved = localStorage.getItem("theme") !== "light";
    } catch (e) {}

    setTheme(saved);

    $("#theme").on("click", function () {

        const dark = !$("body").hasClass("dark");

        setTheme(dark);

        try {
            localStorage.setItem("theme", dark ? "dark" : "light");
        } catch (e) {}

    });


    // =====================================
    // 2. MOBILE NAVIGATION MENU
    // =====================================

    $("#menu").on("click", function () {

        const open = $("nav").toggleClass("open").hasClass("open");

        $(this).attr("aria-expanded", open);

    });


    // Close mobile menu after selecting a page

    $("nav a").on("click", function () {

        $("nav").removeClass("open");

        $("#menu").attr("aria-expanded", "false");

    });


    // =====================================
    // 3. COLLAPSIBLE CONTENT CARDS
    // =====================================

    $(".card h2")
        .attr({
            tabindex: 0,
            title: "Click to show or hide content"
        })
        .on("click keydown", function (e) {

            if (e.type === "keydown" &&
                e.key !== "Enter" &&
                e.key !== " ") {
                return;
            }

            if (e.type === "keydown") {
                e.preventDefault();
            }

            $(this).toggleClass("closed").next().slideToggle(250);

        });


    // =====================================
    // 4. HOME PAGE TYPING ANIMATION
    // =====================================

    if ($("#typed").length) {

        const words = [
            "software development",
            "programming",
            "learning new technologies",
            "problem solving"
        ];

        let w = 0;
        let n = words[0].length;
        let step = -1;

        function type() {

            $("#typed").text(words[w].slice(0, n));

            let wait = step > 0 ? 90 : 40;

            n += step;

            if (n < 0) {
                n = 0;
            }

            if (n === 0 && step === -1) {

                step = 1;

                w = (w + 1) % words.length;

            }

            else if (n === words[w].length && step === 1) {

                step = -1;

                wait = 1600;

            }

            setTimeout(type, wait);

        }

        type();

    }


    // =====================================
    // 5. PRINT / SAVE AS PDF
    // =====================================

    $("#print").on("click", function () {

        window.print();

    });


    // =====================================
    // 6. COPY EMAIL ADDRESS
    // =====================================

    $("#copy").on("click", async function () {

        const btn = $(this);
        const email = btn.data("text");

        try {

            await navigator.clipboard.writeText(email);

            btn.text("Email copied!");

            setTimeout(function () {
                btn.text("Copy Email Address");
            }, 2000);

        }

        catch (e) {

            btn.text("Unable to copy. Select email manually.");

        }

    });


    // =====================================
    // 7. CONTACT FORM VALIDATION
    // =====================================

    $("#form").on("submit", function (e) {

        e.preventDefault();

        const name = $("#name").val().trim();

        const email = $("#email").val().trim();

        const subject = $("#subject").length
            ? $("#subject").val().trim()
            : "Website message from " + name;

        const message = $("#msg").val().trim();

        const status = $("#status");

        status.text("");


        // Check empty fields

        if (!name || !email || !subject || !message) {

            status.text("Please fill in all fields.");

            return;

        }


        // Validate email

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            status.text("Please enter a valid email address.");

            return;

        }


        // Prepare email

        const mailSubject = encodeURIComponent(subject);

        const mailBody = encodeURIComponent(

            "Hello Sunanda,\n\n" +

            "Name: " + name + "\n" +

            "Email: " + email + "\n\n" +

            "Message:\n" + message

        );


        status.text("Opening your email application...");


        // Open default email application

        window.location.href =
            "mailto:sunandasrinivas2006@gmail.com?subject=" +
            mailSubject +
            "&body=" +
            mailBody;

    });


    // =====================================
    // 8. SCROLL PROGRESS BAR
    // =====================================

    const bar = $('<div id="progress"></div>').appendTo("body");

    function updateProgress() {

        const max =
            $(document).height() - $(window).height();

        const progress = max > 0
            ? 100 * $(window).scrollTop() / max
            : 0;

        bar.css("width", progress + "%");

    }

    $(window).on("scroll resize", updateProgress);

    updateProgress();


    // =====================================
    // 9. SCROLL REVEAL ANIMATION
    // =====================================

    if ("IntersectionObserver" in window) {

        const seen = new IntersectionObserver(function (items) {

            items.forEach(function (item) {

                if (item.isIntersecting) {

                    $(item.target).removeClass("wait");

                    seen.unobserve(item.target);

                }

            });

        }, {
            threshold: 0.1
        });

        $(".card").addClass("wait").each(function () {

            seen.observe(this);

        });

    }


    // =====================================
    // 10. INTERACTIVE TERMINAL
    // =====================================

    const replies = {

        help:
            "Commands: about, skills, projects, contact, resume, clear",

        about:
            "Sunanda S\nB.E. Computer Science and Engineering\nPESITM, Shivamogga",

        skills:
            "Java, Python, C, HTML, CSS, SQL, Git and GitHub",

        projects:
            "Student Skill-Gap and Career Path Analyzer\nJob and Internship Recommendation System\nAI Career Advisor",

        contact:
            "Email: sunandasrinivas2006@gmail.com\nGitHub: github.com/Suna-tech-web\nLinkedIn: linkedin.com/in/sunanda-s-b093642ab"

    };


    function run(cmd) {

        cmd = cmd.trim().toLowerCase();

        if (!cmd) return;


        if (cmd === "clear") {

            $("#out").empty();

            return;

        }


        if (cmd === "resume") {

            window.location.href = "resume.html";

            return;

        }


        const reply = Object.prototype.hasOwnProperty.call(replies, cmd)
            ? replies[cmd]
            : "Unknown command. Type help.";


        const out = $("#out");

        out.append(
            document.createTextNode(
                "\n$ " + cmd + "\n" + reply + "\n"
            )
        );

        out.scrollTop(out[0].scrollHeight);

    }


    $(".cmds button").on("click", function () {

        run($(this).text());

    });


    $("#term").on("submit", function (e) {

        e.preventDefault();

        run($("#cmd").val());

        $("#cmd").val("");

    });


    // =====================================
    // 11. MINI SKILL-GAP CHECKER
    // =====================================

    const careers = {

        "Web developer": [
            "HTML",
            "CSS",
            "JavaScript",
            "jQuery",
            "Git",
            "SQL"
        ],

        "Data analyst": [
            "Python",
            "SQL",
            "Excel",
            "Statistics",
            "Data visualization"
        ],

        "Java developer": [
            "Java",
            "OOP",
            "Data structures",
            "SQL",
            "Git"
        ]

    };


    // Run only when career checker exists

    if ($("#career").length) {


        // Display required skills

        function showSkills() {

            $("#skills").empty();

            const selectedCareer = $("#career").val();

            if (!careers[selectedCareer]) return;


            careers[selectedCareer].forEach(function (skill) {

                $("<label>")
                    .append(
                        $("<input type='checkbox'>").val(skill),
                        " " + skill
                    )
                    .appendTo("#skills");

            });

            showScore();

        }


        // Calculate skill matching percentage

        function showScore() {

            const boxes = $("#skills input");

            const missing = boxes.not(":checked")
                .map(function () {
                    return this.value;
                })
                .get();


            const total = boxes.length;

            const completed = boxes.filter(":checked").length;

            const percent = total > 0
                ? Math.round(100 * completed / total)
                : 0;


            $("#score").val(percent);


            if (missing.length > 0) {

                $("#gap").text(
                    percent + "% match. Skills to learn: " +
                    missing.join(", ")
                );

            }

            else {

                $("#gap").text(
                    "100% match! You have all the skills on this list."
                );

            }

        }


        // Career selection

        $("#career").on("change", showSkills);


        // Skill checkbox selection

        $("#skills").on("change", "input", showScore);


        // Initial display

        showSkills();

    }

});
