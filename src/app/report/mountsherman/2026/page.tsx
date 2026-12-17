import ImageCarousel from '@/utils/ImageCarousel';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'RockCairn.com - Mount Sherman',
  keywords: ['Mount Sherman', 'Temmile Range'],
};

export default function Page() {
  return (
    <main className="container content">
      <ul className="climbing-report-nav">
        <li>
          <h1 className="climbing-report-title">
            Mount Sherman - Day Trip 2026
          </h1>
        </li>
        <li className="climbing-report-range">
          <Link
            className="climbing hover:underline hover:underline-offset-4"
            href="../../peaks?search=Tenmile"
          >
            Tenmile Range
          </Link>
        </li>
        <li className="climbing-report-range">
          <Link
            className="climbing hover:underline hover:underline-offset-4"
            href="2004"
          >
            2004 Report
          </Link>
        </li>
        <li className="climbing-report-range">
          <Link
            className="climbing hover:underline hover:underline-offset-4"
            href="2002"
          >
            2002 Report
          </Link>
        </li>
      </ul>
      <div>
        <Image
          className="dark:invert climbing-report-image"
          src="/images/slideshow/sherman-2026_11.jpg"
          alt="Mount Sherman in the background while heading back to the car"
          width={300}
          height={225}
          priority
        />
      </div>
      <span className="caption">
        (Mount Sherman from the saddle with Mount Sheridan)
      </span>

      <article className="climbing-text">
        <section id="summary">
          <h2 className="climbing-h2">Summary</h2>
          <p>
            <span className="climbing-h2">Mount Sherman </span>Elevation
            14,040ft. (<span className="climbing-h2">Sep. 26, 2026</span>)
            &quot;Dauntless Mine Trail Head&quot;, this trail is a class 1,
            trail runs (3.5 miles rt. with 1,800ft.&nbsp; gain). We parked at 
            the closed gate at the end of the four-wheel-drive road about a quarter
            mile short of the dismantled mine.
          </p>

          <ImageCarousel keywords='sherman 2026'/>
        </section>
        <section id="timeline">
          <h2 className="climbing-h2">Trip Schedule break down</h2>
          <table className="climbing" width="100%">
            <tbody>
              <tr>
                <td width="10%" height="21" className="climbing-table-titles">
                  Saturday
                </td>
                <td width="10%" height="21">
                  4:30AM
                </td>
                <td width="80%" height="21">
                  -left the house.
                </td>
              </tr>

              <tr>
                <td>&nbsp;</td>
                <td height="21">7:12AM</td>
                <td height="21">-leave the TH. private property gate.</td>
              </tr>

              <tr>
                <td>&nbsp;</td>
                <td height="21">8:54AM</td>
                <td height="21">-summit Mount Sherman.</td>
              </tr>

              <tr>
                <td>&nbsp;</td>
                <td>&nbsp;</td>
                <td height="21">-rest for 15 minutes on the summit.</td>
              </tr>

              <tr>
                <td>&nbsp;</td>
                <td height="21">10:37AM</td>
                <td height="21">-back at the TH.</td>
              </tr>

              <tr>
                <td>&nbsp;</td>
                <td height="21">11:40AM</td>
                <td height="21">-Lunch at the Shaggy Sheep in Grant.</td>
              </tr>

              <tr>
                <td>&nbsp;</td>
                <td height="21">2:00PM</td>
                <td height="21">-back at home.</td>
              </tr>
            </tbody>
          </table>
        </section>
        <section id="details">
          <p>
            Recent dusting of snow and fierce wind made the ridgeline ascent and descent
            a bit sketchy.
          </p>
          <p>
            The fall colors were nice but a bit muted for such a dry year. We saw a moose on the East side of
            Kenosha Pass.
          </p>
           <p>&nbsp;</p>
        </section>
      </article>
    </main>
  );
}
