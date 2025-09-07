import module from './Navbar.module.css'
import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <div className={module.navbar}>
        <ul>
            <NavLink to="/" style={{ textDecoration: 'none', color:'#8a8a8d' }}><li className={module.logo}><a className={module.navlink}>KALABASI</a>
            <i className="bi bi-arrow-right" style={{"textAlign":"right"}}></i>
            </li></NavLink>
            <NavLink to="/" style={{ textDecoration: 'none', color:'#8a8a8d' }}><li className={module.navitem}><i className="bi bi-graph-up fa-5x"></i><a className={module.navlink}>Homepage</a></li></NavLink>
            <NavLink to="/urunbilgileri" style={{ textDecoration: 'none', color:'#8a8a8d' }}><li className={module.navitem}><i class="bi bi-arrow-right"></i><a className={module.navlink}>Ürün Bilgileri</a></li></NavLink>
            <NavLink to="/urunlistesi" style={{ textDecoration: 'none', color:'#8a8a8d' }}><li className={module.navitem}><i className="bi bi-stack"></i><a className={module.navlink}>Ürün Listesi</a></li></NavLink>
            <NavLink to="/urunhesaplama" style={{ textDecoration: 'none', color:'#8a8a8d' }}><li className={module.navitem}><i class="bi bi-calculator"></i><a className={module.navlink}>Ürün Hesaplama</a></li></NavLink>
            <NavLink to="/yenilisteyukleme" style={{ textDecoration: 'none', color:'#8a8a8d' }}><li className={module.navitem}><i class="bi bi-file-earmark-spreadsheet"></i><a className={module.navlink}>Yeni Liste Yükleme</a></li></NavLink>
        </ul>
    </div>
  )
}