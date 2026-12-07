export default function News() {
  return (
    <section id="news" className="mx-auto max-w-3xl px-5 pb-20 sm:px-8">
      {/* ── NEWS heading (per template) ── */}
      <h2 className="mt-20 text-center font-serif text-3xl font-medium tracking-[0.3em] text-[#e6c988] [text-shadow:0_0_14px_rgba(217,184,105,0.55)] sm:text-4xl">
        NEWS
      </h2>
      <div className="gold-hairline mx-auto mt-6 w-28" />

      {/* ── Press release (per template: continuous, justified, key phrases bold) ── */}
      <div className="mt-10 space-y-6 text-justify text-[0.85rem] leading-[1.85] text-[#e9ddc8] sm:text-[0.9rem]">
        <p>
          <b className="font-semibold text-[#f3e9d6]">Jakarta, 3 Desember 2026,</b>{" "}
          Color Asia Live resmi mengumumkan konser{" "}
          <b className="font-semibold text-[#f3e9d6]">“A Gala Mandopop Evening”</b>{" "}
          yang akan digelar pada{" "}
          <b className="font-semibold text-[#f3e9d6]">Minggu, 24 Januari 2027</b> di{" "}
          <b className="font-semibold text-[#f3e9d6]">NICE PIK 2</b>. Konser ini
          menghadirkan tiga penyanyi Mandarin,{" "}
          <b className="font-semibold text-[#f3e9d6]">Hai Lai A Mu, Nicholas Teo,</b>{" "}
          dan <b className="font-semibold text-[#f3e9d6]">Desy Huang</b>, dalam
          perayaan lagu-lagu Mandopop lintas generasi. Digelar menjelang Imlek 2578
          Kongzili pada 6 Februari 2027, konser ini dirancang sebagai ajang berkumpul
          bersama keluarga sekaligus bernostalgia melalui lagu-lagu Mandarin yang telah
          akrab di telinga berbagai generasi. Menurut Managing Director Color Asia Live,
          David Ananda, musik menjadi sarana yang dapat menyatukan berbagai usia dan
          menghadirkan kehangatan dalam suasana perayaan Imlek.
        </p>

        <p>
          Tiket untuk konser ini bisa didapatkan mulai{" "}
          <b className="font-semibold text-[#f3e9d6]">8 Desember 2026 pukul 11:59 WIB</b>{" "}
          melalui laman dan aplikasi <b className="font-semibold text-[#f3e9d6]">ADDTix</b>{" "}
          serta website{" "}
          <b className="font-semibold text-[#f3e9d6]">www.MandopopGala.com</b>.
        </p>

        <p>
          <b className="font-semibold text-[#f3e9d6]">Para Penampil</b>
        </p>

        <p>
          <b className="font-semibold text-[#f3e9d6]">Hai Lai A Mu (海来阿木)</b>{" "}
          merupakan penyanyi dan penulis lagu asal Tiongkok yang dikenal lewat
          karya-karya bernuansa kehidupan sehari-hari serta karakter vokalnya yang kuat.
          Sejumlah lagunya seperti Fifty Years Later, Farewell, My Friend, dan Three
          Lives, Three Blessings telah populer di berbagai kalangan. Ia juga tiga kali
          tampil di panggung CMG Spring Festival Gala dan telah membawa tur konser
          Better to Meet in Person ke 41 kota dengan lebih dari 48 pertunjukan.
        </p>

        <p>
          <b className="font-semibold text-[#f3e9d6]">Nicholas Teo (张栋梁)</b> adalah
          penyanyi pop Mandarin asal Kuching, Malaysia, yang berbasis di Taiwan. Namanya
          dikenal luas lewat lagu-lagu seperti Ji Mo Na Me Duo, Cuo Ai, dan Bei Ji Xing
          De Yan Lei. Setelah terakhir menggelar tur From Now On di Malaysia, Singapura,
          dan Indonesia pada 2008, kehadirannya kembali di Jakarta menjadi salah satu
          momen yang dinantikan penggemar Mandopop Tanah Air.
        </p>

        <p>
          <b className="font-semibold text-[#f3e9d6]">Desy Huang (黄家美)</b>{" "}
          merupakan penyanyi Mandarin asal Pontianak yang telah meraih berbagai prestasi
          di kompetisi menyanyi internasional di Malaysia dan Singapura. Ia juga pernah
          menggelar konser tunggal Mandarin di Ciputra Artpreneur Jakarta pada 2023 yang
          meraih Rekor MURI. Desy sebelumnya tampil sebagai opening act konser Richie
          Ren di SICC pada 2025.
        </p>
      </div>

    </section>
  );
}
