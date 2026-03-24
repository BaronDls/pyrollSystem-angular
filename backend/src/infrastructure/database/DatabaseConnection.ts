// Aquí iría la conexión a MongoDB
// Por ahora es un stub

export class DatabaseConnection {
  async connect(): Promise<void> {
    console.log('Connecting to database...');
    // TODO: Implementar conexión real a MongoDB
  }

  async disconnect(): Promise<void> {
    console.log('Disconnecting from database...');
  }
}
