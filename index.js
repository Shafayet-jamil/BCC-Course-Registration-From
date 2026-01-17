// ============================================
// GOOGLE SHEETS CONFIGURATION
// ============================================
// REPLACE WITH YOUR GOOGLE APPS SCRIPT URL
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwg_gpge9dXIF6HeNLbn7RFnU-VrxowUjH7e9WLY3c-9Y2XBB3Mn9mM9WaQy-_Q6Kpmrg/exec';

// ============================================
// MODULE ACCORDION
// ============================================
function toggleModule(moduleNum) {
    const content = document.getElementById('module-' + moduleNum);
    const icon = document.getElementById('icon-' + moduleNum);

    for (let i = 1; i <= 6; i++) {
        if (i !== moduleNum) {
            const otherContent = document.getElementById('module-' + i);
            const otherIcon = document.getElementById('icon-' + i);
            if (otherContent && otherIcon) {
                otherContent.classList.remove('active');
                otherIcon.classList.remove('active');
                otherIcon.textContent = '+';
            }
        }
    }

    content.classList.toggle('active');
    icon.classList.toggle('active');
    icon.textContent = content.classList.contains('active') ? '−' : '+';
}

// ============================================
// FORM SUBMISSION
// ============================================
document.getElementById('registrationForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const studentId = document.getElementById('studentId').value.trim();
    const batch = document.getElementById('batch').value.trim();
    const department = document.getElementById('department').value.trim();
    const gender = document.querySelector('input[name="gender"]:checked');
    const phone = document.getElementById('phone').value.trim();
    const transactionId = document.getElementById('transactionId').value.trim();
    const facebookId = document.getElementById('facebookId').value.trim();
    const messengerJoined = document.getElementById('messengerJoined').checked;
    const classroomJoined = document.getElementById('classroomJoined').checked;
    const emailConfirm = document.getElementById('emailConfirm').checked;

    let isValid = true;

    // Validation
    if (!name) {
        document.getElementById('nameError').style.display = 'block';
        isValid = false;
    } else {
        document.getElementById('nameError').style.display = 'none';
    }

    if (!department) {
        document.getElementById('deptError').style.display = 'block';
        isValid = false;
    } else {
        document.getElementById('deptError').style.display = 'none';
    }

    if (!gender) {
        document.getElementById('genderError').style.display = 'block';
        isValid = false;
    } else {
        document.getElementById('genderError').style.display = 'none';
    }

    if (!phone) {
        document.getElementById('phoneError').style.display = 'block';
        isValid = false;
    } else {
        document.getElementById('phoneError').style.display = 'none';
    }

    if (!transactionId) {
        document.getElementById('transactionError').style.display = 'block';
        isValid = false;
    } else {
        document.getElementById('transactionError').style.display = 'none';
    }

    if (!facebookId) {
        document.getElementById('fbError').style.display = 'block';
        isValid = false;
    } else {
        document.getElementById('fbError').style.display = 'none';
    }

    if (!messengerJoined || !classroomJoined) {
        document.getElementById('groupError').style.display = 'block';
        isValid = false;
    } else {
        document.getElementById('groupError').style.display = 'none';
    }

    if (!emailConfirm) {
        document.getElementById('confirmError').style.display = 'block';
        isValid = false;
    } else {
        document.getElementById('confirmError').style.display = 'none';
    }

    if (isValid) {
        const submitBtn = document.querySelector('.submit-btn');
        submitBtn.textContent = '⏳ Submitting...';
        submitBtn.disabled = true;

        const formData = {
            timestamp: new Date().toLocaleString('en-US', { timeZone: 'Asia/Dhaka' }),
            name: name,
            studentId: studentId || 'N/A',
            batch: batch || 'N/A',
            department: department,
            gender: gender.value,
            phone: phone,
            transactionId: transactionId,
            facebookId: facebookId,
            messengerJoined: messengerJoined ? 'Yes' : 'No',
            classroomJoined: classroomJoined ? 'Yes' : 'No'
        };

        try {
            await fetch(SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            alert('✅ Registration submitted successfully!\n\n📧 You will receive confirmation soon.\n🎓 Welcome to JnUITS BCC Season 8!');
            this.reset();
        } catch (error) {
            alert('❌ Submission failed! Please contact:\n📧 jnuitsbd@gmail.com\n📱 01776387624');
        } finally {
            submitBtn.textContent = '🚀 Submit Registration';
            submitBtn.disabled = false;
        }
    }
});