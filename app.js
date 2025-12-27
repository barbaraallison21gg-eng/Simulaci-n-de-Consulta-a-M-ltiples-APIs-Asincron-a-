// ================== PARTE 1: CALLBACKS ==================

/*
  Simulación de Funciones de API
  Estas funciones NO se modifican en esta parte.
*/

const obtenerUsuario = (id, callback) => {
  const demora = Math.random() * 1000 + 500;
  setTimeout(() => {
    if (!id) {
      callback('Error: ID de usuario no proporcionado.', null);
      return;
    }
    console.log(`Buscando usuario con ID: ${id}...`);
    const usuario = { id: id, nombre: 'John Doe', email: 'john.doe@example.com' };
    callback(null, usuario);
  }, demora);
};

const obtenerPosts = (userId, callback) => {
  const demora = Math.random() * 1000 + 500;
  setTimeout(() => {
    if (!userId) {
      callback('Error: ID de usuario no proporcionado para buscar posts.', null);
      return;
    }
    console.log(`Buscando posts del usuario con ID: ${userId}...`);
    const posts = [
      { id: 101, titulo: 'Mi primer post', contenido: '...' },
      { id: 102, titulo: 'Mi segundo post', contenido: '...' }
    ];
    callback(null, posts);
  }, demora);
};

const obtenerComentarios = (postId, callback) => {
  const demora = Math.random() * 1000 + 500;
  setTimeout(() => {
    if (!postId) {
      callback('Error: ID de post no proporcionado para buscar comentarios.', null);
      return;
    }
    console.log(`Buscando comentarios del post con ID: ${postId}...`);
    const comentarios = [
      { id: 1, texto: '¡Excelente post!' },
      { id: 2, texto: 'Muy informativo, gracias.' }
    ];
    callback(null, comentarios);
  }, demora);
};

// -------- Uso con callbacks (callback hell) --------

obtenerUsuario(1, (errorUsuario, usuario) => {
  if (errorUsuario) {
    console.error(errorUsuario);
    return;
  }

  obtenerPosts(usuario.id, (errorPosts, posts) => {
    if (errorPosts) {
      console.error(errorPosts);
      return;
    }

    obtenerComentarios(posts[0].id, (errorComentarios, comentarios) => {
      if (errorComentarios) {
        console.error(errorComentarios);
        return;
      }

      console.log('Comentarios (Callbacks):', comentarios);
    });
  });
});
// ================== PARTE 2: PROMESAS ==================

// Versión con Promesas de las funciones de API

const obtenerUsuarioPromesa = (id) => {
  return new Promise((resolve, reject) => {
    const demora = Math.random() * 1000 + 500;
    setTimeout(() => {
      if (!id) {
        reject('Error: ID de usuario no proporcionado.');
        return;
      }
      console.log(`Buscando usuario (promesa) con ID: ${id}...`);
      const usuario = { id: id, nombre: 'John Doe', email: 'john.doe@example.com' };
      resolve(usuario);
    }, demora);
  });
};

const obtenerPostsPromesa = (userId) => {
  return new Promise((resolve, reject) => {
    const demora = Math.random() * 1000 + 500;
    setTimeout(() => {
      if (!userId) {
        reject('Error: ID de usuario no proporcionado para buscar posts.');
        return;
      }
      console.log(`Buscando posts (promesa) del usuario con ID: ${userId}...`);
      const posts = [
        { id: 101, titulo: 'Mi primer post', contenido: '...' },
        { id: 102, titulo: 'Mi segundo post', contenido: '...' }
      ];
      resolve(posts);
    }, demora);
  });
};

const obtenerComentariosPromesa = (postId) => {
  return new Promise((resolve, reject) => {
    const demora = Math.random() * 1000 + 500;
    setTimeout(() => {
      if (!postId) {
        reject('Error: ID de post no proporcionado para buscar comentarios.');
        return;
      }
      console.log(`Buscando comentarios (promesa) del post con ID: ${postId}...`);
      const comentarios = [
        { id: 1, texto: '¡Excelente post!' },
        { id: 2, texto: 'Muy informativo, gracias.' }
      ];
      resolve(comentarios);
    }, demora);
  });
};

// -------- Uso con promesas (then / catch) --------

obtenerUsuarioPromesa(1)
  .then((usuario) => {
    return obtenerPostsPromesa(usuario.id);
  })
  .then((posts) => {
    return obtenerComentariosPromesa(posts[0].id);
  })
  .then((comentarios) => {
    console.log('Comentarios (Promesas):', comentarios);
  })
  .catch((error) => {
    console.error('Error en la cadena de promesas:', error);
  });
// ================== PARTE 3: ASYNC / AWAIT ==================

async function mostrarPerfilDeUsuario() {
  try {
    const usuario = await obtenerUsuarioPromesa(1);
    const posts = await obtenerPostsPromesa(usuario.id);
    const comentarios = await obtenerComentariosPromesa(posts[0].id);

    console.log('Comentarios (Async/Await):', comentarios);
  } catch (error) {
    console.error('Error en mostrarPerfilDeUsuario:', error);
  }
}

mostrarPerfilDeUsuario();
// ================== FIN DEL CÓDIGO ==================