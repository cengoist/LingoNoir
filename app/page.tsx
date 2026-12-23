import Image from "next/image";
import { Headphones } from "lucide-react";
import { InfoDialog } from "./info-dialog";

function AppStore() {
  const url = process.env.APP_STORE_URL;
  const badge = <>
    <svg viewBox="0 0 24 24" width="30" fill="currentColor" aria-hidden="true">
      <path d="M17.05 12.54c.03 3.5 3.07 4.67 3.1 4.68-.03.09-.49 1.67-1.61 3.3-.97 1.41-1.98 2.82-3.56 2.85-1.56.03-2.06-.92-3.85-.92-1.78 0-2.34.89-3.82.95-1.52.06-2.69-1.53-3.67-2.94C1.65 17.58.13 12.32 2.17 8.77c1.02-1.76 2.83-2.87 4.8-2.9 1.5-.03 2.91 1.01 3.83 1.01.91 0 2.63-1.25 4.43-1.07.75.03 2.87.3 4.24 2.3-.11.07-2.45 1.43-2.42 4.43ZM14.13 3.9c.81-.98 1.36-2.34 1.21-3.7-1.17.05-2.59.78-3.43 1.75-.75.87-1.41 2.25-1.23 3.58 1.31.1 2.64-.66 3.45-1.63Z" />
    </svg>
    <span><small>{url ? "Şimdi indir" : "Çok yakında"}</small>{url ? "App Store" : "App Store’da"}</span>
  </>;
  return url ? <a className="store" href={url}>{badge}</a> : <span className="store">{badge}</span>;
}

export default function Home() {
  const email = process.env.SUPPORT_EMAIL;
  const publisher = process.env.PUBLISHER_NAME;
  const contact = email && <a href={`mailto:${email}`}>{email}</a>;
  const draft = (!publisher || !email || process.env.LEGAL_REVIEWED !== "true") &&
    <small>Taslak · 23 Aralık 2026</small>;

  return (
    <>
      <header>
        <div className="brand">
          <Image src="/brand.svg" alt="" width={48} height={48} />
          <span>Lingo <b>Noir</b></span>
        </div>
        <a className="support" href="#support"><Headphones size={18} /> Destek</a>
      </header>
      <main>
        <div className="eyebrow">Fransızca dedektiflik oyunu</div>
        <h1>Fransızca öğren.<br /><em>Gizemi çöz.</em></h1>
        <p>Paris sokaklarında ipuçlarını topla, şüphelileri sorgula ve her vakada yeni Fransızca kelimeler öğren.</p>
        <AppStore />
        <div className="office" aria-hidden="true" />
      </main>
      <footer>
        <span>© 2026 Lingo Noir</span>
        <nav>
          <a href="#privacy">Gizlilik Politikası</a>
          <a href="#terms">Kullanıcı Sözleşmesi</a>
          <a href="#cookies">Çerez Politikası</a>
          <a href="#delete-account">Hesap Silme</a>
        </nav>
      </footer>

      <InfoDialog id="privacy" title="Gizlilik Politikası">
        {draft}
        <p>Lingo Noir’ı hesap açmadan oynayabilirsin. Oyun ilerlemen, öğrendiğin kelimeler ve tercihlerin cihazında tutulur. E-posta ile kaydolursan adın, soyadın, e-posta adresin, yaşın ve parolanın doğrulama özeti cihazında saklanır. Apple ile girişte Apple’ın sağladığı kimlik ve paylaşmayı seçtiğin bilgiler kullanılır.</p>
        <p>İzin verdiğinde telaffuz alıştırmalarındaki sesin cihazında işlenir, sunucuya gönderilmez. Mikrofon ve bildirim izinlerini iOS ayarlarından değiştirebilirsin.</p>
        <p>Ödemeleri Apple işler. Abonelik doğrulaması için Apple ve etkinse RevenueCat işlem, cihaz ve uygulama kimliği bilgilerini işleyebilir. Kart bilgilerin bize ulaşmaz.</p>
        <p>Bu site reklam veya analiz çerezi kullanmaz. Barındırma hizmeti, güvenlik ve erişim için IP adresi ve istek zamanı gibi teknik verileri kaydedebilir. Destek mesajları talebini yanıtlamak için kullanılır. Ayrıntılar için <a href="#cookies">Çerez Politikası</a> metnine bakabilirsin.</p>
        <p>Hesap kaydın silinene kadar cihazda kalabilir. <a href="#delete-account">Hesap silme adımlarını</a> inceleyebilir, KVKK kapsamındaki bilgi, düzeltme ve silme taleplerin için {publisher || "yayıncı"} ile iletişime geçebilirsin: {contact || <a href="#support">Destek</a>}.</p>
      </InfoDialog>
      <InfoDialog id="terms" title="Kullanıcı Sözleşmesi">
        {draft}
        <p>Lingo Noir, kişisel kullanım için sunulan bir Fransızca öğrenme oyunudur. Hesap açmak isteğe bağlıdır. Kayıt için en az 13 yaşında olman ve gerektiğinde yasal temsilcinin iznini alman gerekir.</p>
        <p>Oyun içeriği ilgili hak sahiplerine aittir. Yasal istisnalar dışında izinsiz kopyalanamaz, dağıtılamaz veya satılamaz. iOS uygulaması için <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Apple’ın standart lisans sözleşmesi</a> geçerlidir.</p>
        <p>Noir Pass isteğe bağlıdır. Fiyat ve süre satın alma ekranında gösterilir. Abonelik, dönem bitiminden en az 24 saat önce iptal edilmediğinde otomatik yenilenebilir. <a href="https://apps.apple.com/account/subscriptions">Aboneliklerini yönetebilir</a> veya <a href="https://reportaproblem.apple.com/">Apple’dan iade talep edebilirsin</a>.</p>
        <p>Oyun belirli bir dil seviyesini garanti etmez. Yasal tüketici hakların saklıdır. {publisher} {contact}</p>
      </InfoDialog>
      <InfoDialog id="cookies" title="Çerez Politikası">
        {draft}
        <p>Çerezler, web sitelerinin tarayıcına kaydettiği küçük veri dosyalarıdır. Lingo Noir web sitesi reklam, analiz veya kişiselleştirme amacıyla çerez kullanmaz.</p>
        <p>Yazı tipleri ve görseller bu siteden yüklenir. Apple gibi başka bir siteye giden bağlantıyı açtığında o sitenin çerez politikası geçerli olur.</p>
        <p>Tarayıcının gizlilik ayarlarından kayıtlı çerezleri görebilir, silebilir veya yeni çerezleri engelleyebilirsin.</p>
      </InfoDialog>
      <InfoDialog id="delete-account" title="Hesap Silme">
        <p>Oturum açtığın cihazda ana menüden <strong>Seçenekler → Hesabı sil</strong> yolunu izle ve onayla. Hesap ve giriş bilgilerin bu cihazdan kalıcı olarak silinir.</p>
        <p>Oyun kaydını da silmek istiyorsan ayrıca <strong>Seçenekler → İlerlemeyi Sıfırla</strong> adımını uygula. Satın alınan paketler ve kozmetikler kalır.</p>
        <p>Hesabını silmek Noir Pass’i iptal etmez. <a href="https://apps.apple.com/account/subscriptions">Apple aboneliklerini yönet</a>.</p>
      </InfoDialog>
      <InfoDialog id="support" title="Destek">
        {email && <p>Sorunu, cihaz modelini ve iOS sürümünü {contact} adresine iletebilirsin. Parolanı veya ödeme bilgilerini paylaşma.</p>}
        <p>Sesli alıştırmalar için Ayarlar → Gizlilik ve Güvenlik bölümünde mikrofon ve konuşma tanıma izinlerini kontrol et.</p>
        <p>Satın aldığın içerik görünmüyorsa aynı Apple hesabıyla uygulamada satın alımları geri yüklemeyi dene.</p>
        <p><a href="https://apps.apple.com/account/subscriptions">Abonelik yönetimi</a> · <a href="https://reportaproblem.apple.com/">İade talebi</a> · <a href="#delete-account">Hesap silme</a></p>
      </InfoDialog>
    </>
  );
}
