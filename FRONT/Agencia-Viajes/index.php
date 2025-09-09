<?php

// Siempre coger lo primero los datos del json lo hago todo asi en una clase porqeu me resulta mas facil



$destinosData = file_get_contents('data/destinos.json');
$destinos = json_decode($destinosData, true);  

$serviciosData = file_get_contents('data/servicios.json');
$servicios = json_decode($serviciosData, true);  


$formEnviado = false;
$mensajeExito = "";

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $nombre = $_POST['nombre'] ?? '';
    $email  = $_POST['email'] ?? '';
    $mensaje = $_POST['mensaje'] ?? '';

    // Hacemos como la validacion de una forma simple
    if (!empty($nombre) && !empty($email) && !empty($mensaje)) {
        
        $formEnviado = true;
        $mensajeExito = "¡Gracias por contactarnos, $nombre! Te responderemos a la brevedad.";
    }
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Travel AnDaVik. - Agencia de Viajes</title>
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
  
  <header>
    <div class="logo">
      <img src="img/Logo.jpg" alt="Logo de Travel & Co." />
      <h1>Travel AnDaVik.</h1>
    </div>
    
    <nav>
      <ul>
        <li><a href="#inicio">Inicio</a></li>
        <li><a href="#destinos">Destinos</a></li>
        <li><a href="#servicios">Servicios</a></li>
        <li><a href="#contacto">Contacto</a></li>
      </ul>
    </nav>
  </header>


  <main id="inicio">
    <section class="presentacion">
      <h2>Bienvenidos a AnDaVik.</h2>
      <p>Somos una agencia dedicada a ofrecer experiencias de viaje únicas, 
         con destinos nacionales e internacionales ajustados a todos los gustos.</p>
    </section>
  </main>

  
  <section id="destinos" class="galeria">
    <h2>Destinos Populares</h2>
    <?php if (!empty($destinos)): ?>
      <?php foreach ($destinos as $destino): ?>
        <figure>
          <img src="img/<?php echo htmlspecialchars($destino['imagen']); ?>" 
               alt="<?php echo htmlspecialchars($destino['nombre']); ?>" />
          <figcaption>
            <strong><?php echo htmlspecialchars($destino['nombre']); ?></strong><br>
            <?php echo htmlspecialchars($destino['descripcion']); ?>
          </figcaption>
        </figure>
      <?php endforeach; ?>
    <?php else: ?>
      <p>No hay destinos disponibles en este momento.</p>
    <?php endif; ?>
  </section>

  
  <section id="servicios">
    <h2>Nuestros Servicios</h2>
    <ul>
      <?php if (!empty($servicios)): ?>
        <?php foreach ($servicios as $servicio): ?>
          <li>
            <strong><?php echo htmlspecialchars($servicio['titulo']); ?>:</strong>
            <?php echo htmlspecialchars($servicio['detalle']); ?>
          </li>
        <?php endforeach; ?>
      <?php else: ?>
        <li>No se han definido servicios.</li>
      <?php endif; ?>
    </ul>
  </section>

  
  <section id="contacto">
    <h2>Contáctanos</h2>

    <?php if ($formEnviado): ?>
      <div class="exito">
        <?php echo $mensajeExito; ?>
      </div>
    <?php else: ?>
      <form action="#contacto" method="POST">
        <label for="nombre">Nombre:</label>
        <input type="text" id="nombre" name="nombre" required />

        <label for="email">Email:</label>
        <input type="email" id="email" name="email" required />

        <label for="mensaje">Mensaje:</label>
        <textarea id="mensaje" name="mensaje" rows="5" required></textarea>

        <button type="submit">Enviar</button>
      </form>
    <?php endif; ?>

  </section>

  
  <footer>
    <div class="redes-sociales">
      <a href="#"><img src="img/tiktok.png" alt="tiktok" /></a>
      <a href="#"><img src="img/twitter.png" alt="Twitter" /></a>
      <a href="#"><img src="img/instagram.png" alt="Instagram" /></a>
    </div>
    <p>© 2025 Travel AnDaVik.</p>
  </footer>
</body>
</html>
