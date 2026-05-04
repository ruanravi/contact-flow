document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    const statusDiv = document.getElementById('formStatus');

    
    const fieldsConfig = {
        name: {
            required: true,
            validate: (value) => {
                const cleanValue = value.trim().replace(/\s+/g, ' ');
                if (cleanValue.length < 3) return 'O nome deve conter pelo menos 3 caracteres.';
                if (!cleanValue.includes(' ')) return 'Por favor, insira seu nome e sobrenome.';
                return null;
            }
        },
        email: {
            required: true,
            validate: (value) => {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value.trim())) return 'Digite um e-mail válido.';
                return null;
            }
        },
        phone: {
            required: true,
            validate: (value) => {
                const phoneRegex = /^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/;
                if (!phoneRegex.test(value.trim())) return 'Digite um telefone válido com DDD (ex: 11 99999-9999).';
                return null;
            }
        },
        subject: {
            required: true,
            validate: (value) => {
                if (!value) return 'Selecione uma opção.';
                return null;
            }
        },
        message: {
            required: true,
            validate: (value) => {
                const text = value.trim();
                if (text.length < 10) return 'A mensagem deve ter pelo menos 10 caracteres.';
                if (text.length > 1000) return 'A mensagem não pode exceder 1000 caracteres.';
                return null;
            }
        }
    };

  
    const validateField = (fieldId) => {
        const inputElement = document.getElementById(fieldId);
        const groupElement = inputElement.parentElement;
        const errorSpan = groupElement.querySelector('.error-message');
        const config = fieldsConfig[fieldId];
        
        const value = inputElement.value;

        
        groupElement.classList.remove('error');
        errorSpan.textContent = '';

        if (config.required && (!value || value.trim() === '')) {
            groupElement.classList.add('error');
            errorSpan.textContent = 'Este campo é obrigatório.';
            return false;
        }

        if (config.validate) {
            const errorMessage = config.validate(value);
            if (errorMessage) {
                groupElement.classList.add('error');
                errorSpan.textContent = errorMessage;
                return false;
            }
        }

        return true;
    };

   
    Object.keys(fieldsConfig).forEach(fieldId => {
        const inputElement = document.getElementById(fieldId);
        
       
        inputElement.addEventListener('blur', () => {
            validateField(fieldId);
        });

        
        inputElement.addEventListener('input', () => {
            if (inputElement.parentElement.classList.contains('error')) {
                validateField(fieldId);
            }
        });
    });

  
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        statusDiv.textContent = '';
        statusDiv.className = 'form-status';

        let isFormValid = true;

       
        Object.keys(fieldsConfig).forEach(fieldId => {
            const isValid = validateField(fieldId);
            if (!isValid) {
                isFormValid = false;
            }
        });

        if (isFormValid) {
            statusDiv.textContent = 'Enviando formulário...';
            statusDiv.style.color = '#4f46e5';

         
            setTimeout(() => {
                statusDiv.textContent = 'Dados enviados com sucesso!';
                statusDiv.className = 'form-status success';
                
                
                form.reset();
            }, 1500);
        } else {
            statusDiv.textContent = 'Por favor, corrija os erros acima antes de enviar.';
            statusDiv.className = 'form-status error';
        }
    });
});