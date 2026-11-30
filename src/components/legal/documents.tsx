/* Legal documents (Turkish), built from COMPANY and the product catalog so a
 * single edit in src/lib/company.ts updates every page. These are templates
 * following 6502 sayılı Tüketicinin Korunması Hakkında Kanun, Mesafeli
 * Sözleşmeler Yönetmeliği and 6698 sayılı KVKK; have them reviewed by a
 * lawyer before relying on them. */

import Link from "next/link";
import { COMPANY, fullAddress, legalHref } from "@/lib/company";
import { formatPrice } from "@/lib/format";
import { LANTERN } from "@/lib/product";

const c = COMPANY;
const price = formatPrice(LANTERN.unitPrice, LANTERN.currency);

function SellerFacts() {
  return (
    <dl className="legal__facts">
      <dt>ÜNVAN</dt>
      <dd>{c.legalName}</dd>
      <dt>ADRES</dt>
      <dd>{fullAddress()}</dd>
      <dt>TELEFON</dt>
      <dd>{c.phone}</dd>
      <dt>E-POSTA</dt>
      <dd>{c.email}</dd>
      {c.kep && (
        <>
          <dt>KEP</dt>
          <dd>{c.kep}</dd>
        </>
      )}
      {c.mersis && (
        <>
          <dt>MERSİS NO</dt>
          <dd>{c.mersis}</dd>
        </>
      )}
      <dt>VERGİ DAİRESİ / NO</dt>
      <dd>
        {c.taxOffice} / {c.taxNumber}
      </dd>
      <dt>WEB SİTESİ</dt>
      <dd>{c.website}</dd>
    </dl>
  );
}

function ProductFacts() {
  return (
    <dl className="legal__facts">
      <dt>ÜRÜN</dt>
      <dd>{LANTERN.name} — taşınabilir denizcilik feneri</dd>
      <dt>TEMEL NİTELİKLER</dt>
      <dd>
        Fırçalanmış 316 paslanmaz çelik gövde, yivli cam difüzör, deri askı kayışı; 2700 K sıcak beyaz ışık, 3 kademeli
        parlaklık; 2 × 2000 mAh Li-ion batarya, USB-C şarj, düşük kademede 40 saate kadar kullanım; IP67 su ve toz
        geçirmezlik; 800 g.
      </dd>
      <dt>BİRİM FİYAT</dt>
      <dd>
        {price} (KDV dahil). Ödeme Türk lirası ile yapılırsa TL fiyat, sipariş anındaki T.C. Merkez Bankası EUR döviz
        satış kuru üzerinden hesaplanır ve ödeme sayfasında kesin tutar olarak gösterilir.
      </dd>
      <dt>KARGO</dt>
      <dd>{c.shippingCost}</dd>
      <dt>TESLİMAT</dt>
      <dd>
        Siparişler {c.dispatchDays} iş günü içinde kargoya verilir; teslimat her durumda sipariş tarihinden itibaren en
        geç 30 gün içinde yapılır. Gönderim yapılan ülkeler: {c.shipsTo}.
      </dd>
      <dt>ÖDEME</dt>
      <dd>
        Kredi / banka kartı ile, {c.paymentProvider} güvenli ödeme altyapısı üzerinden. Kart bilgileri {c.brand}{" "}
        tarafından görülmez ve saklanmaz.
      </dd>
    </dl>
  );
}

/* ─────────────────────────────────────────────────────────────── */

export function OnBilgilendirme() {
  return (
    <>
      <p>
        İşbu Ön Bilgilendirme Formu, 6502 sayılı Tüketicinin Korunması Hakkında Kanun ve Mesafeli Sözleşmeler
        Yönetmeliği uyarınca, siparişinizi onaylamadan önce sizi bilgilendirmek amacıyla hazırlanmıştır. Siparişi
        tamamlamanız, bu formu okuyup anladığınızı gösterir.
      </p>

      <h2>1. SATICI BİLGİLERİ</h2>
      <SellerFacts />

      <h2>2. ÜRÜN, FİYAT VE TESLİMAT</h2>
      <ProductFacts />
      <p>
        Sipariş edilen adet, seçilen para birimi, toplam tutar (vergiler dahil), alıcı ve teslimat adresi bilgileri
        ödeme adımından önce sipariş özetinde gösterilir ve siparişin parçasıdır.
      </p>

      <h2>3. CAYMA HAKKI</h2>
      <p>
        Alıcı, ürünü teslim aldığı tarihten itibaren <strong>{c.withdrawalDays} gün</strong> içinde hiçbir gerekçe
        göstermeksizin ve cezai şart ödemeksizin sözleşmeden cayma hakkına sahiptir. Cayma bildirimi {c.email} adresine
        e-posta ile ya da yazılı olarak yukarıdaki adrese yapılabilir. Koşulların tamamı için{" "}
        <Link href={legalHref("iptal-ve-iade")}>İptal ve İade Koşulları</Link>.
      </p>
      <p>
        Mesafeli Sözleşmeler Yönetmeliği’nin 15. maddesinde sayılan istisnalar saklıdır (ör. tüketicinin istekleri
        doğrultusunda kişiselleştirilen ürünler).
      </p>

      <h2>4. ŞİKÂYET VE UYUŞMAZLIKLAR</h2>
      <p>
        Şikâyetlerinizi {c.email} adresine veya {c.phone} numarasına iletebilirsiniz. Uyuşmazlıklarda, Ticaret Bakanlığı
        tarafından her yıl ilan edilen parasal sınırlar dahilinde alıcının veya satıcının yerleşim yerindeki Tüketici
        Hakem Heyetleri, bu sınırları aşan durumlarda Tüketici Mahkemeleri yetkilidir.
      </p>

      <h2>5. KİŞİSEL VERİLER</h2>
      <p>
        Siparişiniz için paylaştığınız kişisel veriler{" "}
        <Link href={legalHref("gizlilik-ve-kvkk")}>Gizlilik ve KVKK Aydınlatma Metni</Link> kapsamında işlenir.
      </p>
    </>
  );
}

/* ─────────────────────────────────────────────────────────────── */

export function MesafeliSatis() {
  return (
    <>
      <h2>MADDE 1 — TARAFLAR</h2>
      <h3>1.1 Satıcı</h3>
      <SellerFacts />
      <h3>1.2 Alıcı</h3>
      <p>
        Siparişi {c.website} üzerinden veren ve sipariş formunda adı, soyadı, adresi, telefonu ve e-posta adresi yer alan
        gerçek veya tüzel kişi (“Alıcı”). Alıcı bilgileri sipariş kaydında ve tarafınıza iletilen sipariş onayında yer
        alır.
      </p>

      <h2>MADDE 2 — KONU</h2>
      <p>
        İşbu sözleşmenin konusu, Alıcı’nın Satıcı’ya ait internet sitesi üzerinden elektronik ortamda sipariş verdiği,
        aşağıda nitelikleri ve satış fiyatı belirtilen ürünün satışı ve teslimi ile ilgili olarak 6502 sayılı Tüketicinin
        Korunması Hakkında Kanun ve Mesafeli Sözleşmeler Yönetmeliği hükümleri uyarınca tarafların hak ve
        yükümlülüklerinin belirlenmesidir.
      </p>

      <h2>MADDE 3 — SÖZLEŞME KONUSU ÜRÜN</h2>
      <ProductFacts />
      <p>
        Ürünün adedi, seçilen para birimi ve vergiler dahil toplam satış bedeli, ödeme adımından önce sipariş özetinde
        gösterilen ve Alıcı’nın onayladığı tutardır.
      </p>

      <h2>MADDE 4 — GENEL HÜKÜMLER</h2>
      <ol>
        <li>
          Alıcı, sözleşme konusu ürünün temel nitelikleri, satış fiyatı, ödeme şekli ve teslimata ilişkin{" "}
          <Link href={legalHref("on-bilgilendirme-formu")}>Ön Bilgilendirme Formu</Link>’nu okuyup bilgi sahibi olduğunu ve
          elektronik ortamda gerekli teyidi verdiğini kabul eder.
        </li>
        <li>
          Ürün, sipariş tarihinden itibaren yasal 30 günlük süreyi aşmamak kaydıyla, Alıcı’nın belirttiği teslimat
          adresine {c.carrier} aracılığıyla teslim edilir. Satıcı siparişi {c.dispatchDays} iş günü içinde kargoya verir.
        </li>
        <li>
          Satıcı, ürünü sağlam, eksiksiz, siparişte belirtilen niteliklere uygun ve varsa garanti belgesi ile kullanım
          kılavuzuyla birlikte teslim etmekle yükümlüdür.
        </li>
        <li>
          Satıcı, mücbir sebepler veya olağanüstü durumlar nedeniyle edimini yerine getiremeyeceğini anlarsa bunu Alıcı’ya
          derhal bildirir; bu durumda tahsil edilen bedel en geç 14 gün içinde iade edilir.
        </li>
        <li>
          Ödemenin kartın sahibi dışındaki bir kişi tarafından haksız veya hukuka aykırı biçimde kullanıldığının
          bankaca bildirilmesi halinde Satıcı, ürünü teslim etmeme hakkını saklı tutar.
        </li>
        <li>
          Ürün, Alıcı’dan başka bir kişiye teslim edilecekse, teslim edilen kişinin teslimatı kabul etmemesinden Satıcı
          sorumlu tutulamaz.
        </li>
      </ol>

      <h2>MADDE 5 — CAYMA HAKKI</h2>
      <p>
        Alıcı, ürünün kendisine veya gösterdiği adresteki kişiye teslim tarihinden itibaren {c.withdrawalDays} gün içinde
        hiçbir gerekçe göstermeksizin ve cezai şart ödemeksizin sözleşmeden cayabilir. Cayma hakkının kullanımı ve iade
        süreci <Link href={legalHref("iptal-ve-iade")}>İptal ve İade Koşulları</Link>’nda düzenlenmiştir ve bu
        sözleşmenin ayrılmaz parçasıdır.
      </p>

      <h2>MADDE 6 — AYIPLI MAL VE GARANTİ</h2>
      <p>
        Ürün 2 yıl garantilidir. Ayıplı ürün teslimi halinde Alıcı, 6502 sayılı Kanun’un 11. maddesi uyarınca
        sözleşmeden dönme, satış bedelinden indirim isteme, ücretsiz onarım veya ayıpsız misli ile değişim haklarından
        birini kullanabilir.
      </p>

      <h2>MADDE 7 — UYUŞMAZLIKLARIN ÇÖZÜMÜ</h2>
      <p>
        İşbu sözleşmeden doğan uyuşmazlıklarda, Ticaret Bakanlığı’nca ilan edilen parasal sınırlar dahilinde Tüketici
        Hakem Heyetleri, bu sınırları aşan durumlarda Tüketici Mahkemeleri yetkilidir.
      </p>

      <h2>MADDE 8 — YÜRÜRLÜK</h2>
      <p>
        Alıcı, siparişi onaylayıp ödemeyi gerçekleştirdiğinde işbu sözleşmenin tüm koşullarını kabul etmiş sayılır.
        Sözleşme, siparişin onaylandığı tarihte yürürlüğe girer. Satıcı, sözleşmeyi ve sipariş bilgilerini en az 3 yıl
        süreyle saklar.
      </p>
    </>
  );
}

/* ─────────────────────────────────────────────────────────────── */

export function IptalIade() {
  return (
    <>
      <h2>1. SİPARİŞ İPTALİ</h2>
      <p>
        Siparişiniz kargoya verilmeden önce {c.email} adresine veya {c.phone} numarasına sipariş numaranızla
        (SV-…) başvurarak iptal edebilirsiniz. Ödemeniz, iptal tarihinden itibaren en geç 14 gün içinde ödemede
        kullandığınız karta iade edilir.
      </p>

      <h2>2. CAYMA HAKKI ({c.withdrawalDays} GÜN)</h2>
      <p>
        Ürünü teslim aldığınız tarihten itibaren {c.withdrawalDays} gün içinde hiçbir gerekçe göstermeden ve ceza ödemeden
        cayma hakkınızı kullanabilirsiniz.
      </p>
      <ol>
        <li>
          Cayma bildiriminizi süre içinde {c.email} adresine e-posta ile (ad-soyad, sipariş numarası, iade edilecek ürün)
          ya da yazılı olarak <strong>{fullAddress()}</strong> adresine iletin.
        </li>
        <li>
          Ürünü, cayma bildiriminizden itibaren en geç 10 gün içinde, orijinal kutusu, deri kayışı, şarj kablosu ve
          varsa garanti belgesiyle birlikte {c.carrier} ile yukarıdaki adrese gönderin. Satıcı’nın anlaşmalı kargo
          firmasıyla yapılan iade gönderimlerinin kargo bedeli Satıcı’ya aittir.
        </li>
        <li>
          Cayma bildiriminizin Satıcı’ya ulaştığı tarihten itibaren en geç 14 gün içinde, ürün bedeli ve varsa teslimat
          masrafı ödemede kullandığınız karta, ödediğiniz para birimi ve tutar üzerinden iade edilir. İadenin hesabınıza
          yansıma süresi bankanıza bağlıdır.
        </li>
        <li>
          Ürünün olağan kullanımı dışında kullanılması nedeniyle oluşan değer kaybından Alıcı sorumludur. Ürünü
          incelemek amacıyla makul ölçüde açmak ve denemek cayma hakkını ortadan kaldırmaz.
        </li>
      </ol>

      <h2>3. CAYMA HAKKININ KULLANILAMAYACAĞI DURUMLAR</h2>
      <p>
        Mesafeli Sözleşmeler Yönetmeliği’nin 15. maddesindeki istisnalar saklıdır; örneğin Alıcı’nın istekleri veya
        kişisel ihtiyaçları doğrultusunda hazırlanan (kişiselleştirilmiş, gravürlü vb.) ürünlerde cayma hakkı
        kullanılamaz.
      </p>

      <h2>4. HASARLI VEYA AYIPLI TESLİMAT</h2>
      <p>
        Teslimat sırasında paketin hasarlı olduğunu fark ederseniz kargo görevlisine tutanak tutturmanızı rica ederiz.
        Ürünün ayıplı çıkması halinde 6502 sayılı Kanun’un 11. maddesindeki haklarınızı (sözleşmeden dönme, bedel
        indirimi, ücretsiz onarım veya ayıpsız misliyle değişim) kullanabilirsiniz; bu durumda tüm kargo masrafları
        Satıcı’ya aittir. Ürün 2 yıl garantilidir.
      </p>

      <h2>5. İLETİŞİM</h2>
      <p>
        {c.legalName} · {fullAddress()} · {c.phone} · {c.email}
      </p>
    </>
  );
}

/* ─────────────────────────────────────────────────────────────── */

export function GizlilikKvkk() {
  return (
    <>
      <p>
        {c.legalName} (“{c.brand}” veya “Veri Sorumlusu”) olarak kişisel verilerinizin güvenliğine önem veriyoruz. Bu
        metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) md. 10 uyarınca aydınlatma yükümlülüğümüzü yerine
        getirmek ve gizlilik uygulamalarımızı açıklamak için hazırlanmıştır.
      </p>

      <h2>1. VERİ SORUMLUSU</h2>
      <SellerFacts />

      <h2>2. İŞLENEN KİŞİSEL VERİLER</h2>
      <ul>
        <li>
          <strong>Kimlik:</strong> ad, soyad; Türkiye’den yapılan siparişlerde ödeme kuruluşunun talep etmesi halinde
          T.C. kimlik numarası.
        </li>
        <li>
          <strong>İletişim:</strong> e-posta adresi, telefon numarası, teslimat ve fatura adresi.
        </li>
        <li>
          <strong>Müşteri işlem:</strong> sipariş numarası, sipariş içeriği, tutar, para birimi, iletişim formu
          mesajları.
        </li>
        <li>
          <strong>İşlem güvenliği:</strong> IP adresi ve ödeme sırasında oluşan teknik kayıtlar.
        </li>
        <li>
          <strong>Finansal:</strong> Kart bilgileriniz {c.brand} tarafından alınmaz, görülmez ve saklanmaz; ödeme,{" "}
          {c.paymentProvider} tarafından kendi güvenli sayfasında işlenir.
        </li>
      </ul>

      <h2>3. İŞLEME AMAÇLARI VE HUKUKİ SEBEPLER</h2>
      <ul>
        <li>
          Siparişin alınması, ödemenin yapılması, ürünün teslimi, iade ve garanti süreçleri — sözleşmenin kurulması ve
          ifası (KVKK md. 5/2-c).
        </li>
        <li>Fatura düzenlenmesi, yasal saklama ve resmi makamlara bildirim — hukuki yükümlülük (md. 5/2-ç).</li>
        <li>Dolandırıcılığın önlenmesi ve işlem güvenliği — meşru menfaat (md. 5/2-f).</li>
        <li>İletişim formu ile gönderdiğiniz sorulara yanıt verilmesi — meşru menfaat (md. 5/2-f).</li>
      </ul>
      <p>Pazarlama amaçlı ileti gönderilmez; gönderilecek olursa ayrıca açık rızanız alınır.</p>

      <h2>4. AKTARIM</h2>
      <p>Kişisel verileriniz yalnızca yukarıdaki amaçlar için gerekli olduğu ölçüde şu alıcılarla paylaşılır:</p>
      <ul>
        <li>Ödeme işlemleri için {c.paymentProvider} (lisanslı ödeme kuruluşu) ve bankalar,</li>
        <li>Teslimat için {c.carrier},</li>
        <li>Muhasebe ve mali müşavirlik hizmeti alınan kişiler ile kanunen yetkili kamu kurumları,</li>
        <li>
          Sitenin barındırılması ve iletişim formu e-postalarının iletilmesi için hizmet aldığımız, sunucuları yurt dışında
          (ABD/AB) bulunabilen altyapı sağlayıcıları (Vercel Inc., Resend). Yurt dışına aktarım KVKK md. 9’daki
          koşullara uygun olarak yapılır.
        </li>
      </ul>

      <h2>5. TOPLAMA YÖNTEMİ</h2>
      <p>
        Veriler, sitedeki sipariş ve iletişim formları ile ödeme sürecinde elektronik ortamda, otomatik yollarla
        toplanır.
      </p>

      <h2>6. ÇEREZLER VE YEREL DEPOLAMA</h2>
      <p>
        Sitede reklam veya izleme çerezi kullanılmaz. Sepetiniz ve para birimi tercihiniz yalnızca tarayıcınızın yerel
        deposunda (localStorage) tutulur; sunucularımıza gönderilmez ve tarayıcı ayarlarınızdan silinebilir.
      </p>

      <h2>7. SAKLAMA SÜRESİ</h2>
      <p>
        Sipariş ve fatura kayıtları ilgili mevzuatın öngördüğü süreler boyunca (Türk Ticaret Kanunu ve Vergi Usul Kanunu
        uyarınca 10 yıl), iletişim formu mesajları en fazla 2 yıl saklanır; süre sonunda silinir, yok edilir veya anonim
        hale getirilir.
      </p>

      <h2>8. HAKLARINIZ (KVKK md. 11)</h2>
      <p>
        Kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, işlenme amacını ve amacına
        uygun kullanılıp kullanılmadığını öğrenme, yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme, eksik
        veya yanlış işlenmişse düzeltilmesini, KVKK md. 7 çerçevesinde silinmesini veya yok edilmesini isteme, bu
        işlemlerin aktarılan üçüncü kişilere bildirilmesini isteme, münhasıran otomatik sistemlerle analiz sonucu
        aleyhinize bir sonuç çıkmasına itiraz etme ve kanuna aykırı işleme nedeniyle zarara uğramanız halinde zararın
        giderilmesini talep etme haklarına sahipsiniz.
      </p>
      <p>
        Başvurularınızı, Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ’e uygun olarak, kimliğinizi teyit
        edici bilgilerle birlikte {c.email} adresine (sistemimizde kayıtlı e-posta adresinizden), {c.kep ? `${c.kep} KEP adresine ` : ""}
        veya yazılı olarak {fullAddress()} adresine iletebilirsiniz. Başvurular en geç 30 gün içinde ücretsiz olarak
        sonuçlandırılır.
      </p>
    </>
  );
}
