GeoRocket Website
=================

This is the source code of the GeoRocket website <https://georocket.io>.

Building
--------

    ./gradlew build

This will perform a full build. The compiled website will be placed in the
`site` directory.

    gulp

Once the full build has succeeded it's sufficient to run `gulp` to just rebuild
the static HTML pages.

    gulp watch

You may also run `gulp watch` to run a web server on <http://localhost:4000> and
to watch for changes on the source files in the background.

Publishing
----------

The website is published to GitHub Pages automatically by a GitHub Actions
workflow (see `.github/workflows/deploy.yml`) whenever something is pushed to
the `master` branch. Pull requests are built as well, but not deployed.

The workflow builds the website with Gradle, uploads the `site` directory as
an artifact and deploys it with the official `actions/deploy-pages` action.
<https://georocket.io> is configured as a custom domain in the repository
settings (Settings &rarr; Pages).

Build Docker image
------------------

*Follow the build instructions above first.* Then run the following command:

    docker build -t georocket-website .

License
-------

GeoRocket is licensed under the
[Apache License, Version 2.0](http://www.apache.org/licenses/LICENSE-2.0).

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
