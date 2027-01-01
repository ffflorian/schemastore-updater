/* eslint-disable */

/**
 * Schema for image sprite generation files
 */
export interface Sprite {
  /**
   * Define custom CSS declarations to inject into the generated stylesheet.
   */
  customstyles?: {
    /**
     * A custom CSS declaration (property: value).
     */
    [k: string]: string | number | undefined;
  };
  /**
   * The image resolution of the generated image sprite
   *
   * @default 96
   */
  dpi?: number;
  /**
   * An array of file paths relative to this document. The name must be unique.
   */
  images: {
    /**
     * A source image for the sprite.
     */
    [k: string]: string | undefined;
  };
  /**
   * Optimizes the generated image either lossy or lossless. Requires the "Image Optimizer" extension for Visual Studio
   *
   * @default "lossless"
   */
  optimize?: 'lossless' | 'lossy' | 'none';
  /**
   * The orientation of the individual images inside the generated sprite.
   *
   * @default "vertical"
   */
  orientation?: 'horizontal' | 'vertical';
  /**
   * Output format of the generated image sprite.
   *
   * @default "png"
   */
  output?: 'png' | 'jpg' | 'gif';
  /**
   * The padding around each individual image in the sprite. The value is in pixels.
   *
   * @default 10
   */
  padding?: number;
  /**
   * Add any path root in front of the generated. Example: "/images/"
   *
   * @default ""
   */
  pathprefix?: string;
  /**
   * Define stylesheets (css, less, sass) to be generated as part of the sprite generation process.
   *
   * @default "none"
   */
  stylesheet?: 'none' | 'css' | 'less' | 'scss' | 'styl';
  [k: string]: unknown | undefined;
}
