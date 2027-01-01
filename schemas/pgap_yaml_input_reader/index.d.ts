/* eslint-disable */

/**
 * Sequence reads used to build the assembly
 */
export type SRAAssemblyData = {
  /**
   * SRA Accession
   *
   * Sequence Read Archive (SRA) accession for the run (with SRR, ERR or DRR prefix)
   *
   * @default ""
   */
  accession: string;
}[];
/**
 * Optional, but include if intending to submit to GenBank. Authors can be different from the contact.
 */
export type AuthorSOfTheGenomeAssembly = {
  author: {
    /**
     * @default ""
     */
    first_name: string;
    /**
     * @default ""
     */
    last_name: string;
    /**
     * First letter of middle name
     *
     * @default ""
     */
    middle_initial?: string;
  };
}[];
export type AuthorS = {
  author?: {
    /**
     * @default ""
     */
    first_name: string;
    /**
     * @default ""
     */
    last_name: string;
    /**
     * First letter of middle name
     *
     * @default ""
     */
    middle_initial?: string;
  };
}[];
/**
 * Can be only one of: published, in-press, unpublished
 */
export type PublicationStatus = 'published' | 'in-press' | 'unpublished';
export type PublicationDescribingTheGenomeAssembly = {
  publication: {
    authors?: AuthorS;
    /**
     * @default ""
     */
    status?: PublicationStatus;
    /**
     * PubMed ID for the publication
     *
     * @default ""
     */
    pmid?: number;
    /**
     * @default ""
     */
    title?: string;
  };
}[];

/**
 * NCBI Prokaryotic Genome Annotation Pipeline (PGAP) input metadata (submol) JSON/YAML configuration file
 */
export interface NCBIPGAPSubmolYAML {
  /**
   * The value of this keyword MUST be a URI (containing a scheme) and this URI MUST be normalized.
   *
   * @default ""
   */
  $schema?: string;
  /**
   * Name of the project that generated the genome assembly
   *
   * @default ""
   */
  consortium?: string;
  /**
   * Free text comment about the genome assembly
   *
   * Appears in the COMMENT section of each GenBank sequence record.
   *
   * @default ""
   */
  comment?: string;
  /**
   * Reserved
   *
   * NCBI internal flag used for testing.
   *
   * @default false
   */
  tp_assembly?: boolean;
  sra?: SRAAssemblyData;
  authors: AuthorSOfTheGenomeAssembly;
  /**
   * BioProject ID (PRJXX) for the project, if available
   *
   * @default ""
   */
  bioproject?: string;
  /**
   * BioSample ID (SAMXXX) for the sequenced sample, if available
   *
   * @default ""
   */
  biosample?: string;
  contact_info: SubmitterContactInformation;
  fasta?: {
    /**
     * Class of input type
     *
     * @default ""
     */
    class?: string;
    /**
     * Location of input file
     *
     * @default ""
     */
    location?: string;
  };
  /**
   * One to 9-letter prefix to use for naming genes on this genome assembly. If an official locus tag prefix was already reserved from an INSDC organization (GenBank, ENA or DDBJ) for the given BioSample and BioProject pair, provide here. Otherwise, provide a string of your choice. If no value is provided, the prefix 'pgaptmp' will be used. See more details in this Note about locus tags at: https://github.com/ncbi/pgap/wiki/Input-Files#Note-about-locus-tags
   *
   * @default ""
   */
  locus_tag_prefix?: string;
  organism?: {
    /**
     * Strain of the sequenced organism
     *
     * @default ""
     */
    strain?: string;
    /**
     * Genus and species
     *
     * Binomial name or, if the species is unknown, genus for the sequenced organism. This identifier must be valid in NCBI Taxonomy. See Taxonomy information for how to find out if the name is valid: https://github.com/ncbi/pgap/wiki/Input-Files#Taxonomy-information
     *
     * @default ""
     */
    genus_species?: string;
  };
  publications?: PublicationDescribingTheGenomeAssembly;
  /**
   * Topology of the sequences included in the fasta file
   *
   * Possible values are linear or circular. Circular means that the first base in the sequence is adjacent to the last base. Please provide the topology in the metadata YAML file only if it is applicable to ALL sequences in the fasta file. If some sequences in the assembled genome are circular and others linear, include the topology in the definition line of each sequence in the fasta file with the tag value pair [topology=circular] or [topology=linear], after the SeqID and a space (e.g. >seq1 [topology=circular]). If the topology is provided in neither the metadata YAML nor the fasta file, the sequences will be presumed to be linear.
   *
   * @default ""
   */
  topology?: string;
  /**
   * Location of the sequences included in the fasta file
   *
   * Possible values are chromosome or plasmid. Please provide the location in the metadata YAML file only if it is applicable to ALL sequences in the fasta file. If some sequences in the assembled genome are chromosomes and others plasmids, include the location in the definition line of each sequence in the fasta file with the tag value pair [location=chromosome] or [location=plasmid], after the SeqID and a space (e.g. >seq1 [location=plasmid]). In plasmid case add [plasmid-name=<plasmidname>]. If the location is provided in neither the metadata YAML nor the fasta file, the sequences will be presumed to be chromosome. Note: since 2021 releases of PGAPx this will affect noticeably the annotation on the molecule
   *
   * @default ""
   */
  location?: string;
}
/**
 * Optional, but include if intending to submit to GenBank. The main contact for this genome assembly.
 */
export interface SubmitterContactInformation {
  /**
   * State or region
   *
   * @default ""
   */
  state?: string;
  /**
   * Fax number
   *
   * @default ""
   */
  fax?: string;
  /**
   * @default ""
   */
  city: string;
  /**
   * @default ""
   */
  country: string;
  /**
   * Department or division submitting the genome assembly
   *
   * @default ""
   */
  department: string;
  /**
   * Email address
   *
   * @default ""
   */
  email: string;
  /**
   * @default ""
   */
  first_name: string;
  /**
   * First letter of middle name
   *
   * @default ""
   */
  middle_initial?: string;
  /**
   * @default ""
   */
  last_name: string;
  /**
   * Organization or consortium submitting the genome assembly
   *
   * @default ""
   */
  organization: string;
  /**
   * Phone number
   *
   * @default ""
   */
  phone?: string;
  /**
   * @default ""
   */
  postal_code: string;
  /**
   * Street address
   *
   * @default ""
   */
  street: string;
}
