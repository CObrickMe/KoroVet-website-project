(() => {
    const form = document.getElementById('appointmentForm');
    const phoneInput = document.getElementById('userPhone');
    const phoneError = document.getElementById('userPhoneError');

    const successModal = document.getElementById('successModal');
    const modalContent = document.getElementById('modalContent');
    const closeModalBtn = document.getElementById('closeModalBtn');

    if (!form || !phoneInput || !phoneError || !successModal || !modalContent || !closeModalBtn) {
        return;
    }

    let isPhoneTouched = false;
    let previousActiveElement = null;
    let closeModalTimer = null;
    let lastValidState = null;
    let lastErrorMessage = '';

    function validatePhone() {
        const digitsOnly = phoneInput.value.replace(/\D/g, '');

        let isFormatValid = false;
        let errorMessage = 'Введіть коректний номер телефону';

        if (digitsOnly.startsWith('380') && digitsOnly.length === 12) {
            isFormatValid = true;
        } else if (digitsOnly.startsWith('0') && digitsOnly.length === 10) {
            isFormatValid = true;
        } else if (digitsOnly.length > 12) {
            errorMessage = 'Забагато цифр у номері';
        } else if (digitsOnly.length > 0 && digitsOnly.length < 10) {
            errorMessage = 'Номер занадто короткий';
        }

        if (!isFormatValid) {
            if (lastValidState !== false) {
                phoneInput.setAttribute('aria-invalid', 'true');
                phoneInput.removeAttribute('data-valid');
                phoneError.classList.remove('hidden');
                lastValidState = false;
            }
            if (lastErrorMessage !== errorMessage) {
                phoneError.textContent = errorMessage;
                lastErrorMessage = errorMessage;
            }
        } else if (lastValidState !== true) {
            phoneInput.setAttribute('aria-invalid', 'false');
            phoneInput.setAttribute('data-valid', 'true');
            phoneError.classList.add('hidden');
            lastValidState = true;
            lastErrorMessage = '';
        }

        return { isValid: isFormatValid, digitsOnly };
    }

    phoneInput.addEventListener('input', (e) => {
        const cleanedValue = e.target.value.replace(/[^\d\+\s\(\)\-]/g, '');
        if (e.target.value !== cleanedValue) {
            e.target.value = cleanedValue;
        }
        if (isPhoneTouched) {
            validatePhone();
        }
    });

    phoneInput.addEventListener('blur', (e) => {
        isPhoneTouched = true;
        const { isValid, digitsOnly } = validatePhone();

        if (isValid) {
            e.target.value = digitsOnly.length === 10 ? `+38${digitsOnly}` : `+${digitsOnly}`;
        }
    });

    function openModal() {
        clearTimeout(closeModalTimer);
        previousActiveElement = document.activeElement;

        successModal.classList.remove('hidden');
        successModal.classList.add('flex');
        successModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';

        requestAnimationFrame(() => {
            successModal.classList.remove('opacity-0');
            modalContent.classList.remove('scale-95', 'opacity-0');
            closeModalBtn.focus();
        });

        document.addEventListener('keydown', handleModalKeydown);
    }

    function closeModal() {
        clearTimeout(closeModalTimer);

        successModal.classList.add('opacity-0');
        modalContent.classList.add('scale-95', 'opacity-0');
        successModal.setAttribute('aria-hidden', 'true');

        closeModalTimer = setTimeout(() => {
            successModal.classList.add('hidden');
            successModal.classList.remove('flex');
            document.body.style.overflow = '';

            if (previousActiveElement) {
                previousActiveElement.focus();
            }
        }, 300);

        document.removeEventListener('keydown', handleModalKeydown);

        form.reset();

        isPhoneTouched = false;
        lastValidState = null;
        lastErrorMessage = '';
        phoneInput.removeAttribute('data-valid');
        phoneInput.setAttribute('aria-invalid', 'false');
        phoneError.classList.add('hidden');
    }

    function handleModalKeydown(event) {
        if (event.key === 'Escape') {
            closeModal();
        }
        if (event.key === 'Tab') {
            event.preventDefault();
            closeModalBtn.focus();
        }
    }

    closeModalBtn.addEventListener('click', closeModal);

    successModal.addEventListener('click', (event) => {
        if (event.target === successModal) {
            closeModal();
        }
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        isPhoneTouched = true;
        const { isValid: isPhoneValid } = validatePhone();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        if (!isPhoneValid) {
            phoneInput.focus();
            return;
        }

        openModal();
    });
})();