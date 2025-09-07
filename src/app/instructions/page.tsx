export default function InstructionsPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 py-10 px-6">
      <div className="max-w-3xl mx-auto space-y-4">
        <h1 className="text-2xl font-bold">Sida Loo Ciyaaro Jare-Oday</h1>
        <ol className="list-decimal pl-6 space-y-3 text-slate-200/90">
          <li>
            <strong>Wejiga Dejinta (Dhigista):</strong> Labada ciyaartoy waxay si isdaba-joog ah u dhigaan
            hal dhagax meel bannaan oo ka mid ah 24-ka boos. Haddii ciyaaryahan sameeyo 3 isku xariiq
            (tiro toosan ama jiif), wuxuu helayaa mudnaan (first-move) ee wejiga dhaqdhaqaaqa.
          </li>
          <li>
            <strong>Ka-saarista Kadib Dhigista:</strong> Markii boosaska oo dhan la buuxiyo (24),
            <em>labada</em> ciyaaryahan waxay kala saaraan min 1 dhagax oo ka tirsan lammaanahooda
            (A ka saar → B ka saar).
          </li>
          <li>
            <strong>Wejiga Dhaqdhaqaaqa:</strong> Ciyaartoydu waxay dhaqaajiyaan hal dhagax mar kasta
            oo loo wareejiyo boos deris ah oo bannaan (xariiqyada isku xira). Haddii ciyaaryahan sameeyo
            3 isku xariiq, isla markiiba wuu ka saari karaa 1 dhagax oo ka tirsan lammaanihiisa.
          </li>
          <li>
            <strong>Xeerka “Xannibaadda” (Stuck):</strong> Haddii ciyaaryahan aanu haysan dhaqdhaqaaq sharci ah,
            waa inuu sameeyaa dhaqdhaqaaq <em>furitaan</em> (unblock) oo <u>aan</u> samaynin 3 isku xariiq;
            ujeeddadu waa in boos la furo si ciyaartu u socoto.
          </li>
          <li>
            <strong>Haddii aan la helin 3 isku xariiq inta lagu jiro dhigista:</strong> Wejiga dhaqdhaqaaqa
            waxaa bilaabaya <strong>Ciyaaryahanka B</strong>.
          </li>
          <li>
            <strong>Rematch:</strong> Haddii ciyaar labaad la dalbado, <strong>ciyaaryahankii guuleystay</strong>
            ciyaartii hore ayaa bilaabaya <strong>wejiga dhigista</strong> (ma aha in mar walba A bilaabo).
          </li>
          <li>
            <strong>Guusha:</strong> Ciyaartu waxay dhammaanaysaa marka ciyaaryahan laga saaro dhagaxiisa oo dhan,
            ama uu ka haro wax ka yar 3 dhagax — markaas ma awoodi karo inuu sameeyo 3 isku xariiq.
          </li>
        </ol>
      </div>
    </main>
  );
}
