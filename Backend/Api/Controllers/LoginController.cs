using Microsoft.AspNetCore.Mvc;

namespace ApiGimnasio.Controllers
{
    [ApiController]
    [Route("api/sistema")]
    public class LoginController : ControllerBase
    {
        [HttpPost("autenticar")]
        public IActionResult Autenticar([FromBody] DtoCredenciales dt)
        {
            if (dt.Usuario == "usuario" && dt.Clave == "password123")
            {
                return Ok(new { valido = true, usuario = dt.Usuario, token = "simulacion-token" });
            }
            return BadRequest(new { valido = false, mensaje = "Error en los datos ingresados" });
        }
    }

    public class DtoCredenciales
    {
        public string Usuario { get; set; } = "";
        public string Clave { get; set; } = "";
    }
}