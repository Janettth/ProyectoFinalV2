<?php
session_start();
include("PHP/conexion.php");
?>

<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Panel de Base de Datos</title>
  <link rel="stylesheet" href="CSS/estilo.css">

</head>
<body>
  <div id="contenedor_principal">
    <header>
      <div id="logo">
        <a href="#">Tailandia</a>
      </div>

      <div id="sesion">
        <a id="btn_iniciar_sesion" href="InicioSesion.html">Iniciar sesión</a>
        <a id="btn_cerrar_sesion" href="PHP/cerrar_sesion.php" style="display: none;" onclick="ocultarBoton()">Cerrar sesión</a>
      </div>
    </header>

    <nav>
      <ul>
        <li><a href="#">Platillos</a></li>
        <li><a href="#">Ubicaciones</a></li>
        <li><a href="#">Nosotros</a></li>
      </ul>
    </nav>

     <!-- Lista de platillos -->
    <div class="contenedor_platillos">
      <?php
      $sql = "SELECT ID, Nombre FROM platillos";
      $resultado = $conexion->query($sql);

      if ($resultado->num_rows > 0) {
        while ($fila = $resultado->fetch_assoc()) {
          echo "
          <div class='plantilla_info' onclick='MostrarInfo({$fila['ID']})'>
            <img src='assets/platillo_default.jpg' alt='{$fila['Nombre']}'>
            <p>{$fila['Nombre']}</p>
          </div>
          ";
        }
      } else {
        echo "<p>No hay platillos registrados.</p>";
      }
      ?>
    </div>

    <!-- Contenedor que mostrará la información del platillo seleccionado -->
    <div class="contenedor_info_platillo" id="contenedor_info">
        <div class="seccion_salir">
          <button onclick="cerrarInfo()">Salir</button>
        </div>
        
        <div class="contenedor_uno">
          <div id="primera_seccion">
            <img id="imagen_platillo" src="" alt="">
            <div class="titulo platillo" id="nombre_platillo">Selecciona un platillo</div>
            
          </div>

          <div id="segunda_seccion">
            <div class="info_platillo" id="info_platillo"></div>
          </div>

          
        </div>

        <div class="contenedor_dos">
          <h4>La gente opina...</h4>
          <div id="comentarios"></div>
          <button class="btn_comentar" onclick="HacerComentario(<?php echo isset($_SESSION['usuario_id']) ? 'true' : 'false'; ?>)">
            COMENTAR
          </button>
          <div class="seccion_comentar" style="display: none;">
            <textarea id="comentario_texto" placeholder="Escribe tu comentario..."></textarea>
            <button onclick="EnviarComentario()">Enviar</button>
          </div>
        </div>
      </div>

    </div>
  </div>
</body>
<script src="JS/funciones.js"></script>
</html>
