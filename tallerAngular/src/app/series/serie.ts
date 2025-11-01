export class Serie {
  private _id: number;
  private _name: string;
  private _channel: string;
  private _seasons: number;
  private _description: string;
  private _webpage: string;
  private _image: string;

  constructor(id: number, name: string, channel: string, seasons: number, description: string, webpage: string, image: string) {
    this._id = id;
    this._name = name;
    this._channel = channel;
    this._seasons = seasons;
    this._description = description;
    this._webpage = webpage;
    this._image = image;
  }

  get seasons(): number {
    return this._seasons;
  }

  get id(): number {
    return this._id;
  }

  get channel(): string {
    return this._channel;
  }

  get name(): string {
    return this._name;
  }

  get description(): string {
    return this._description;
  }

  get webpage(): string {
    return this._webpage;
  }

  get image(): string {
    return this._image;
  }

  set image(image: string) {
    this._image = image;
  }
}
