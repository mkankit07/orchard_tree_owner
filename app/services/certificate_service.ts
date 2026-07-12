import { DateTime } from 'luxon';
import CommonHelper from '#helpers/common';
import Certificate from '#models/certificate';

class CertificateService {
  public async generate(userId: string, treeId: string, subscriptionId: string): Promise<Certificate> {
    const certificateNumber = `CERT-${DateTime.now().toFormat('yyyyLLdd')}-${CommonHelper.uniqueString(8)}`;
    const pdfUrl = `/certificates/${certificateNumber}.pdf`;

    return Certificate.create({
      userId,
      treeId,
      subscriptionId,
      certificateNumber,
      pdfUrl,
      issuedAt: DateTime.now(),
      archivedAt: null,
      meta: {},
    });
  }

  public async listByUser(userId: string, page: number, perPage: number): Promise<unknown> {
    return Certificate.query().where('userId', userId).orderBy('issuedAt', 'desc').paginate(page, perPage);
  }
}

export default new CertificateService();
