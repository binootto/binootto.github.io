import React from 'react';
import type { Language } from '../types/resume';

interface Topography3dSectionProps {
  active: boolean;
  lang: Language;
}

const STL_BLOB_URL = 'https://github.com/binootto/ibitiraquire3d/blob/main/ibitiraquire.stl';
const STL_RAW_URL = 'https://raw.githubusercontent.com/binootto/ibitiraquire3d/main/ibitiraquire.stl';
const REPO_URL = 'https://github.com/binootto/ibitiraquire3d';

const TOPO_COPY: Record<
  Language,
  {
    tag: string;
    title: string;
    subtitle: string;
    cardDesc: string;
    viewGithub: string;
    downloadRaw: string;
    openRepo: string;
  }
> = {
  en: {
    tag: '3D TOPOGRAPHY // STL',
    title: '3D Topography',
    subtitle: 'Topographic STL meshes and three-dimensional elevation models.',
    cardDesc:
      'STL topographic mesh model of Serra do Ibitiraquire (PR) hosted in binootto/ibitiraquire3d.',
    viewGithub: 'View ibitiraquire.stl on GitHub',
    downloadRaw: 'Download STL File (RAW)',
    openRepo: 'Open ibitiraquire3d Repo',
  },
  pt: {
    tag: 'TOPOGRAFIA 3D // STL',
    title: 'Topografia 3D',
    subtitle: 'Malhas topográficas em formato STL e modelos tridimensionais de relevo.',
    cardDesc:
      'Modelo topográfico em malha STL da Serra do Ibitiraquire (PR) hospedado no repositório binootto/ibitiraquire3d.',
    viewGithub: 'Ver ibitiraquire.stl no GitHub',
    downloadRaw: 'Baixar arquivo STL (RAW)',
    openRepo: 'Abrir repositório ibitiraquire3d',
  },
  fr: {
    tag: 'TOPOGRAPHIE 3D // STL',
    title: 'Topographie 3D',
    subtitle: 'Maillages topographiques au format STL et modèles numériques de terrain 3D.',
    cardDesc:
      'Modèle topographique en maillage STL de la Serra do Ibitiraquire (PR) hébergé sur binootto/ibitiraquire3d.',
    viewGithub: 'Voir ibitiraquire.stl sur GitHub',
    downloadRaw: 'Télécharger le fichier STL (RAW)',
    openRepo: 'Ouvrir le dépôt ibitiraquire3d',
  },
  it: {
    tag: 'TOPOGRAFIA 3D // STL',
    title: 'Topografia 3D',
    subtitle: 'Mesh topografiche in formato STL e modelli tridimensionali di elevazione.',
    cardDesc:
      'Modello topografico in mesh STL della Serra do Ibitiraquire (PR) ospitato in binootto/ibitiraquire3d.',
    viewGithub: 'Visualizza ibitiraquire.stl su GitHub',
    downloadRaw: 'Scarica file STL (RAW)',
    openRepo: 'Apri repository ibitiraquire3d',
  },
  de: {
    tag: '3D-TOPOGRAFIE // STL',
    title: '3D-Topografie',
    subtitle: 'Topografische STL-Meshes und dreidimensionale Höhenmodelle.',
    cardDesc:
      'Topografisches STL-Mesh-Modell der Serra do Ibitiraquire (PR) gehostet in binootto/ibitiraquire3d.',
    viewGithub: 'ibitiraquire.stl auf GitHub ansehen',
    downloadRaw: 'STL-Datei herunterladen (RAW)',
    openRepo: 'Repository ibitiraquire3d öffnen',
  },
};

export const Topography3dSection: React.FC<Topography3dSectionProps> = ({ active, lang }) => {
  const copy = TOPO_COPY[lang];

  return (
    <section
      id="view-topo3d"
      className={`view-section ${active ? 'active' : ''}`}
      aria-labelledby="topo3dHeading"
    >
      <div className="glass-panel">
        <div className="section-header">
          <div>
            <span className="section-tag">{copy.tag}</span>
            <h2 id="topo3dHeading" className="section-title">
              {copy.title}
            </h2>
          </div>
          <p className="section-subtitle">{copy.subtitle}</p>
        </div>

        <div className="contact-grid">
          <article className="action-card">
            <div>
              <div className="role-top" style={{ marginBottom: '8px' }}>
                <div className="action-card-title" style={{ marginBottom: 0 }}>
                  Ibitiraquire 3D (ibitiraquire.stl)
                </div>
                <span className="badge-completed">STL #01</span>
              </div>
              <div className="action-card-sub">{copy.cardDesc}</div>
              <div className="tag-row" style={{ marginTop: '12px' }}>
                <span className="tech-pill">STL Mesh</span>
                <span className="tech-pill">Serra do Ibitiraquire</span>
                <span className="tech-pill">3D Terrain</span>
              </div>
            </div>

            <div className="card-actions-stack">
              <a
                href={STL_BLOB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="action-btn"
              >
                <span>{copy.viewGithub}</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href={STL_RAW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="action-btn green"
              >
                <span>{copy.downloadRaw}</span>
                <span aria-hidden="true">↓</span>
              </a>
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="action-btn subtle"
              >
                <span>{copy.openRepo}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
