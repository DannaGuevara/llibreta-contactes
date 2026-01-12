// 1. Càrrega inicial des del fitxer JSON al LocalStorage
async function carregarDadesInicials() {
    if (!localStorage.getItem('contactes')) {
        try {
            const resposta = await fetch('contacts.json');
            const dades = await resposta.json();
            localStorage.setItem('contactes', JSON.stringify(dades));
        } catch (error) {
            console.error("Error carregant el JSON:", error);
        }
    }
    mostrarTaula();
}

// 2. Mostrar la llista a la taula d'index.html
function mostrarTaula() {
    const contactes = JSON.parse(localStorage.getItem('contactes')) || [];
    const tbody = document.getElementById('llista-contactes');
    if (!tbody) return;

    tbody.innerHTML = '';
    contactes.forEach(c => {
        tbody.innerHTML += `
            <tr>
                <td>${c.id}</td>
                <td>${c.nom}</td>
                <td>${c.email}</td>
                <td>${c.telefon}</td>
                <td>
                    <a href="detall.html?id=${c.id}" class="btn-edit">Veure/Editar</a>
                    <button onclick="esborrarContacte(${c.id})" class="btn-delete">Esborrar</button>
                </td>
            </tr>`;
    });
}

// 3. Funció per esborrar un contacte
function esborrarContacte(id) {
    if (confirm("Segur que vols esborrar aquest contacte?")) {
        let contactes = JSON.parse(localStorage.getItem('contactes'));
        contactes = contactes.filter(c => c.id !== id);
        localStorage.setItem('contactes', JSON.stringify(contactes));
        mostrarTaula();
    }
}

// 4. Funció per afegir un nou contacte (afegir.html)
function afegirContacte() {
    const contactes = JSON.parse(localStorage.getItem('contactes')) || [];
    const nouID = contactes.length > 0 ? Math.max(...contactes.map(c => c.id)) + 1 : 1;

    const nouContacte = {
        id: nouID,
        nom: document.getElementById('nou-nom').value,
        email: document.getElementById('nou-email').value,
        telefon: document.getElementById('nou-telefon').value
    };

    contactes.push(nouContacte);
    localStorage.setItem('contactes', JSON.stringify(contactes));
    window.location.href = 'index.html';
}

// 5. Carregar dades a la pàgina de detall (detall.html)
function carregarDetallContacte() {
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'));
    const contactes = JSON.parse(localStorage.getItem('contactes')) || [];
    const contacte = contactes.find(c => c.id === id);

    if (contacte) {
        document.getElementById('edit-id').value = contacte.id;
        document.getElementById('edit-nom').value = contacte.nom;
        document.getElementById('edit-email').value = contacte.email;
        document.getElementById('edit-telefon').value = contacte.telefon;
    }
}

// 6. Guardar modificacions (detall.html)
function guardarModificacio() {
    const id = parseInt(document.getElementById('edit-id').value);
    let contactes = JSON.parse(localStorage.getItem('contactes'));
    
    const index = contactes.findIndex(c => c.id === id);
    if (index !== -1) {
        contactes[index].nom = document.getElementById('edit-nom').value;
        contactes[index].email = document.getElementById('edit-email').value;
        contactes[index].telefon = document.getElementById('edit-telefon').value;
        
        localStorage.setItem('contactes', JSON.stringify(contactes));
        alert("Contacte actualitzat!");
        window.location.href = 'index.html';
    }
}