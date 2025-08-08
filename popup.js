// Utility functions for generating UUID V4 and Chilean RUTs

// Generate UUID V4
function generateUUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

// Generate Chilean RUT
function generateChileanRUT() {
    // Generate a random number between 1000000 and 99999999
    const rutNumber = Math.floor(Math.random() * 90000000) + 10000000;
    
    // Calculate the verification digit
    const verificationDigit = calculateVerificationDigit(rutNumber);
    
    // Format the RUT with dots and dash
    return formatRUT(rutNumber, verificationDigit);
}

// Calculate verification digit for Chilean RUT using the new algorithm
function calculateVerificationDigit(T) {
    var M = 0;
    var S = 1;
    var tempT = T;
    
    while (tempT > 0) {
        var digit = tempT % 10;
        S = (S + digit * (9 - M % 6)) % 11;
        tempT = Math.floor(tempT / 10);
        M++;
    }
    
    // Si el resultado es 11, el dígito verificador será 0 (cero).
    // Si el resultado es 10, el dígito verificador será 'k'.
    // En otro caso, el resultado será el propio dígito verificador.
    var result = S ? S - 1 : 'k';
    
    // Convert to string if it's a number, or return 'k' if it's already 'k'
    return result === 'k' ? 'k' : result.toString();
}

// Format RUT with dots and dash
function formatRUT(rutNumber, verificationDigit) {
    const rutString = rutNumber.toString();
    let formatted = '';
    
    // Add dots every 3 digits from right to left
    for (let i = 0; i < rutString.length; i++) {
        if (i > 0 && (rutString.length - i) % 3 === 0) {
            formatted += '.';
        }
        formatted += rutString[i];
    }
    
    return formatted + '-' + verificationDigit;
}

// Remove dots from RUT (keep only numbers and verification digit)
function removeDotsFromRUT(rutWithDots) {
    return rutWithDots.replace(/\./g, '');
}

// Convert PEM to ArrayBuffer
function pemToArrayBuffer(pem) {
    try {
        const base64 = pem.replace(/-----BEGIN [^-]+-----|-----END [^-]+-----|\s/g, '');
        const binary = atob(base64);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
            bytes[i] = binary.charCodeAt(i);
        }
        return bytes.buffer;
    } catch (error) {
        throw new Error('Invalid PEM format: ' + error.message);
    }
}

// Convert certificate to DER format
function certificateToDer(certificatePem) {
    try {
        const base64 = certificatePem.replace(/-----BEGIN CERTIFICATE-----|-----END CERTIFICATE-----|\s/g, '');
        if (!base64) {
            throw new Error('Invalid certificate format');
        }
        return base64;
    } catch (error) {
        throw new Error('Invalid certificate format: ' + error.message);
    }
}

// Generate digital signature with JWS format
async function generateDigitalSignature(privateKeyPem, certificatePem, jsonDocument) {
    try {
        // Parse the JSON document
        let document;
        try {
            document = JSON.parse(jsonDocument);
        } catch (error) {
            throw new Error('Invalid JSON format: ' + error.message);
        }
        
        const documentString = JSON.stringify(document);
        
        // Convert private key to CryptoKey
        const privateKeyArrayBuffer = pemToArrayBuffer(privateKeyPem);
        let privateKey;
        try {
            privateKey = await crypto.subtle.importKey(
                'pkcs8',
                privateKeyArrayBuffer,
                {
                    name: 'RSASSA-PKCS1-v1_5',
                    hash: 'SHA-256'
                },
                false,
                ['sign']
            );
        } catch (error) {
            throw new Error('Invalid private key format: ' + error.message);
        }
        
        // Convert certificate to DER format
        const derCertificate = certificateToDer(certificatePem);
        
        // Create the payload
        const payload = new TextEncoder().encode(documentString);
        
        // Sign the payload
        const signature = await crypto.subtle.sign(
            'RSASSA-PKCS1-v1_5',
            privateKey,
            payload
        );
        
        // Convert signature to base64
        const signatureBase64 = btoa(String.fromCharCode(...new Uint8Array(signature)));
        
        // Create the JWS header
        const header = {
            alg: 'RS256',
            b64: false,
            crit: ['b64'],
            x5c: [derCertificate]
        };
        
        const headerBase64 = btoa(JSON.stringify(header));
        
        // Return in the format: ${jws.protected}..${jws.signature}
        return `${headerBase64}..${signatureBase64}`;
    } catch (error) {
        console.error('Error generating signature:', error);
        throw new Error('Failed to generate signature: ' + error.message);
    }
}

// Copy text to clipboard
async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        showNotification('Copied to clipboard!');
    } catch (err) {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showNotification('Copied to clipboard!');
    }
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #48bb78;
        color: white;
        padding: 12px 20px;
        border-radius: 6px;
        font-size: 14px;
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 2000);
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // UUID generation
    const generateUuidBtn = document.getElementById('generate-uuid');
    const uuidOutput = document.getElementById('uuid-output');
    const copyUuidBtn = document.getElementById('copy-uuid');
    
    generateUuidBtn.addEventListener('click', function() {
        const uuid = generateUUID();
        uuidOutput.value = uuid;
        uuidOutput.classList.add('generated');
        setTimeout(() => uuidOutput.classList.remove('generated'), 300);
    });
    
    copyUuidBtn.addEventListener('click', function() {
        if (uuidOutput.value) {
            copyToClipboard(uuidOutput.value);
        }
    });
    
    // RUT generation
    const generateRutBtn = document.getElementById('generate-rut');
    const rutOutput = document.getElementById('rut-output');
    const copyRutBtn = document.getElementById('copy-rut');
    const copyRutNoDotsBtn = document.getElementById('copy-rut-no-dots');
    
    generateRutBtn.addEventListener('click', function() {
        const rut = generateChileanRUT();
        rutOutput.value = rut;
        rutOutput.classList.add('generated');
        setTimeout(() => rutOutput.classList.remove('generated'), 300);
    });
    
    copyRutBtn.addEventListener('click', function() {
        if (rutOutput.value) {
            copyToClipboard(rutOutput.value);
        }
    });
    
    copyRutNoDotsBtn.addEventListener('click', function() {
        if (rutOutput.value) {
            const rutWithoutDots = removeDotsFromRUT(rutOutput.value);
            copyToClipboard(rutWithoutDots);
        }
    });
    
    // Signature generation
    const privateKeyInput = document.getElementById('private-key');
    const certificateInput = document.getElementById('certificate');
    const jsonDocumentInput = document.getElementById('json-document');
    const generateSignatureBtn = document.getElementById('generate-signature');
    const signatureOutput = document.getElementById('signature-output');
    const copySignatureBtn = document.getElementById('copy-signature');
    
    let privateKeyContent = '';
    let certificateContent = '';
    
    privateKeyInput.addEventListener('change', function(event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                privateKeyContent = e.target.result;
            };
            reader.readAsText(file);
        }
    });
    
    certificateInput.addEventListener('change', function(event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                certificateContent = e.target.result;
            };
            reader.readAsText(file);
        }
    });
    
    generateSignatureBtn.addEventListener('click', async function() {
        if (!privateKeyContent) {
            showNotification('Please select a private key file');
            return;
        }
        if (!certificateContent) {
            showNotification('Please select a certificate file');
            return;
        }
        if (!jsonDocumentInput.value.trim()) {
            showNotification('Please enter a JSON document');
            return;
        }
        
        try {
            generateSignatureBtn.disabled = true;
            generateSignatureBtn.textContent = 'Generating...';
            
            const signature = await generateDigitalSignature(
                privateKeyContent,
                certificateContent,
                jsonDocumentInput.value
            );
            
            signatureOutput.value = signature;
            signatureOutput.classList.add('generated');
            setTimeout(() => signatureOutput.classList.remove('generated'), 300);
            
            showNotification('Signature generated successfully!');
        } catch (error) {
            showNotification('Error: ' + error.message);
        } finally {
            generateSignatureBtn.disabled = false;
            generateSignatureBtn.textContent = 'Generate Signature';
        }
    });
    
    copySignatureBtn.addEventListener('click', function() {
        if (signatureOutput.value) {
            copyToClipboard(signatureOutput.value);
        }
    });
    
    // Generate initial values
    generateUuidBtn.click();
    generateRutBtn.click();
});
