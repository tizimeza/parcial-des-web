import { Box, Container, Grid, Typography, IconButton, Divider, Link } from '@mui/material'
import FacebookIcon from '@mui/icons-material/Facebook'
import InstagramIcon from '@mui/icons-material/Instagram'
import TwitterIcon from '@mui/icons-material/Twitter'
import EmailIcon from '@mui/icons-material/Email'
import PhoneIcon from '@mui/icons-material/Phone'
import LocationOnIcon from '@mui/icons-material/LocationOn'

/*
 * Footer.jsx — Pie de página completo.
 * Contiene: nombre de la empresa, email, teléfono, dirección,
 * redes sociales (ficticias) y copyright.
 */
export default function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: 'primary.dark', color: 'white', mt: 'auto', pt: 6, pb: 3 }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Columna 1: empresa */}
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" gutterBottom>
              Fake Store
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8 }}>
              Tu tienda online de confianza. Los mejores productos al mejor precio,
              con envíos a todo el país.
            </Typography>
          </Grid>

          {/* Columna 2: contacto */}
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" gutterBottom>
              Contacto
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <EmailIcon fontSize="small" />
              <Typography variant="body2">contacto@fakestore.com</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <PhoneIcon fontSize="small" />
              <Typography variant="body2">+54 11 5555-1234</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <LocationOnIcon fontSize="small" />
              <Typography variant="body2">Av. Siempre Viva 742, Buenos Aires</Typography>
            </Box>
          </Grid>

          {/* Columna 3: redes sociales ficticias */}
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" gutterBottom>
              Seguinos
            </Typography>
            <Box>
              <IconButton color="inherit" component={Link} href="#" aria-label="Facebook">
                <FacebookIcon />
              </IconButton>
              <IconButton color="inherit" component={Link} href="#" aria-label="Instagram">
                <InstagramIcon />
              </IconButton>
              <IconButton color="inherit" component={Link} href="#" aria-label="Twitter">
                <TwitterIcon />
              </IconButton>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 3, borderColor: 'rgba(255,255,255,0.2)' }} />

        <Typography variant="body2" align="center" sx={{ opacity: 0.7 }}>
          © {new Date().getFullYear()} Fake Store — Todos los derechos reservados.
        </Typography>
      </Container>
    </Box>
  )
}
